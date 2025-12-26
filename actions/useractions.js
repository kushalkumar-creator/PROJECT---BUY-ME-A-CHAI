"use server"

import Razorpay from "razorpay"
import Payment from "@/models/Payment"
import connectDb from "@/db/connectDb"
import User from "@/models/User"

export const initiate = async (amount, to_username, paymentform) => {
    try {
        await connectDb()

        let user = await User.findOne({username: to_username})
        
        if(!user || !user.razorpayid || !user.razorpaysecret) {
            throw new Error("User not found or Razorpay credentials not configured")
        }
        
        const secret = user.razorpaysecret

        var instance = new Razorpay({ 
            key_id: user.razorpayid, 
            key_secret: secret 
        })

        let options = {
            amount: Number.parseInt(amount),
            currency: "INR",
        }

        let x = await instance.orders.create(options)

        await Payment.create({
            oid: x.id, 
            amount: amount/100, 
            to_user: to_username, 
            name: paymentform.name, 
            message: paymentform.message
        })

        return x
    } catch (error) {
        console.error("Initiate payment error:", error)
        throw error
    }
}

export const fetchuser = async (username) => {
    try {
        await connectDb()
        console.log("Fetching user from DB:", username)
        
        let u = await User.findOne({username: username}).lean()
        
        if (!u) {
            console.log("User not found:", username)
            return null
        }
        
        // Convert _id to string
        let user = {
            ...u,
            _id: u._id.toString()
        }
        
        console.log("User found:", user)
        return user
    } catch (error) {
        console.error("Fetch user error:", error)
        return null
    }
}

export const fetchpayments = async (username) => {
    try {
        await connectDb()
        console.log("Fetching payments for:", username)
        
        let payments = await Payment.find({to_user: username, done: true})
            .sort({amount: -1})
            .limit(10)
            .lean()
        
        // Convert _id to string for each payment
        const paymentsData = payments.map(p => ({
            ...p,
            _id: p._id.toString()
        }))
        
        console.log("Payments found:", paymentsData.length)
        return paymentsData
    } catch (error) {
        console.error("Fetch payments error:", error)
        return []
    }
}

export const updateProfile = async(data, oldusername) => {
    try {
        await connectDb()
        let ndata = Object.fromEntries(data)
        
        console.log("Updating profile:", { oldusername, newData: ndata })
        
        if(oldusername !== ndata.username){
            let u = await User.findOne({username: ndata.username})
            if(u){
                return {error: "Username already exists"}
            }
            await Payment.updateMany({to_user: oldusername}, {to_user: ndata.username})
        }
        
        await User.updateOne({email: ndata.email}, ndata)
        console.log("Profile updated successfully")
        
        return { success: true }
    } catch (error) {
        console.error("Update profile error:", error)
        return { error: error.message }
    }
}