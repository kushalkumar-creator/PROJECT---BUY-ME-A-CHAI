"use client"
import React, { useEffect, useState } from 'react'
import Script from 'next/script'
import { fetchuser, fetchpayments, initiate } from '@/actions/useractions'
import { useSearchParams } from 'next/navigation'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Bounce } from 'react-toastify';
import { useRouter } from 'next/navigation'

const PaymentPage = ({ username }) => {
    const [paymentform, setPaymentform] = useState({ name: "", message: "", amount: "" })
    const [currentUser, setcurrentUser] = useState({})
    const [payments, setPayments] = useState([])
    const [loading, setLoading] = useState(true)
    const searchParams = useSearchParams()
    const router = useRouter()

    useEffect(() => {
        getData()
    }, [username])

    useEffect(() => {
        if (searchParams.get("paymentdone") == "true") {
            toast('Thanks for your donation!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Bounce,
            });
            router.push(`/${username}`)
        }
    }, [searchParams, router, username])

    const handleChange = (e) => {
        setPaymentform({ ...paymentform, [e.target.name]: e.target.value })
    }

    const getData = async () => {
        try {
            setLoading(true)
            console.log("Fetching user:", username)

            let u = await fetchuser(username)
            console.log("User data:", u)
            setcurrentUser(u || {})

            let dbpayments = await fetchpayments(username)
            console.log("Payments:", dbpayments)
            setPayments(dbpayments || [])
        } catch (error) {
            console.error("Error fetching data:", error)
            toast.error('Failed to load user data')
        } finally {
            setLoading(false)
        }
    }

    const pay = async (amount) => {
        // Validation
        if (!paymentform.name || paymentform.name.length < 3) {
            toast.error('Please enter your name (minimum 3 characters)')
            return
        }

        if (!paymentform.message || paymentform.message.length < 4) {
            toast.error('Please enter a message (minimum 4 characters)')
            return
        }

        if (!amount || amount < 100) {
            toast.error('Minimum amount is ₹1')
            return
        }

        // Check if user has configured Razorpay
        if (!currentUser.razorpayid || !currentUser.razorpaysecret) {
            toast.error('Payment gateway not configured by creator!', {
                position: "top-right",
                autoClose: 5000,
                theme: "light",
            });
            return;
        }

        try {
            // Get the order Id 
            let a = await initiate(amount, username, paymentform)
            console.log("Order created:", a)

            let orderId = a.id

            var options = {
                "key": currentUser.razorpayid,
                "amount": amount,
                "currency": "INR",
                "name": "Get Me A Chai",
                "description": "Support " + username,
                "image": currentUser.profilepic || "https://i.pinimg.com/originals/4c/23/6b/4c236b354cf649509ed6838820484eab.gif",
                "order_id": orderId,
                "callback_url": `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,
                "prefill": {
                    "name": paymentform.name,
                    "email": "",
                    "contact": ""
                },
                "notes": {
                    "address": "Get Me A Chai"
                },
                "theme": {
                    "color": "#3399cc"
                }
            }

            var rzp1 = new Razorpay(options);
            rzp1.open();
        } catch (error) {
            console.error("Payment error:", error)
            toast.error('Failed to initiate payment. Please try again.')
        }
    }

    if (loading) {
        return (
            <div className="text-white text-center py-20">
                <div className="text-2xl">Loading...</div>
            </div>
        )
    }

    if (!currentUser || !currentUser.username) {
        return (
            <div className="text-white text-center py-20">
                <div className="text-2xl">User not found</div>
            </div>
        )
    }

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light" />

            <Script src="https://checkout.razorpay.com/v1/checkout.js"></Script>

            <div className='cover w-full relative'>
                <img
                    className='object-cover w-full h-48 md:h-[350px]'
                    src={currentUser.coverpic || 'https://c10.patreonusercontent.com/4/patreon-media/p/campaign/4842667/452146dcfeb04f38853368f554aadde1/eyJ3IjoxOTIwLCJ3ZSI6MX0%3D/16.gif?token-time=1745020800&token-hash=2eeJPPb0ERxCYqKYE6Q72RdYLRdAF_fPZbLnJvHKX6k%3D'}
                    alt="Cover"
                    onError={(e) => {
                        e.target.src = 'https://c10.patreonusercontent.com/4/patreon-media/p/campaign/4842667/452146dcfeb04f38853368f554aadde1/eyJ3IjoxOTIwLCJ3ZSI6MX0%3D/16.gif?token-time=1745020800&token-hash=2eeJPPb0ERxCYqKYE6Q72RdYLRdAF_fPZbLnJvHKX6k%3D'
                    }}
                />
                <div className='absolute -bottom-20 right-[33%] md:right-[46%] border-white overflow-hidden border-2 rounded-full size-36'>
                    <img
                        className='rounded-full object-cover size-36'
                        width={128}
                        height={128}
                        src={currentUser.profilepic || 'https://i.pinimg.com/originals/4c/23/6b/4c236b354cf649509ed6838820484eab.gif'}
                        alt="Profile"
                        onError={(e) => {
                            e.target.src = 'https://i.pinimg.com/originals/4c/23/6b/4c236b354cf649509ed6838820484eab.gif'
                        }}
                    />
                </div>
            </div>

            <div className="info flex justify-center items-center my-24 mb-32 flex-col gap-2">
                <div className='font-bold text-lg'>
                    @{username}
                </div>
                <div className='text-slate-400'>
                    {currentUser.name || "Creator"}
                </div>
                <div className='text-slate-400'>
                    Lets help {username} get a chai!
                </div>
                <div className='text-slate-400'>
                    {payments.length} Payments . ₹{payments.reduce((a, b) => a + b.amount, 0)} raised
                </div>

                <div className="payment flex gap-3 w-[80%] mt-11 flex-col md:flex-row">
                    <div className="supporters w-full md:w-1/2 bg-slate-900 rounded-lg text-white p-5 md:p-10">
                        <h2 className='text-2xl font-bold my-5'>Top 10 Supporters</h2>
                        <ul className='mx-5 text-lg'>
                            {payments.length == 0 && <li>No payments yet</li>}
                            {payments.map((p, i) => {
                                return <li key={i} className='my-4 flex gap-2 items-center'>
                                    <img width={33} src="https://i.pinimg.com/originals/4c/23/6b/4c236b354cf649509ed6838820484eab.gif" alt="user avatar" />
                                    <span>
                                        {p.name} donated <span className='font-bold'>₹{p.amount}</span> with a message &quot;{p.message}&quot;
                                    </span>
                                </li>
                            })}
                        </ul>
                    </div>

                    <div className="makePayment w-full md:w-1/2 bg-slate-900 rounded-lg text-white p-5 md:p-10">
                        <h2 className='text-2xl font-bold my-5'>Make a Payment</h2>
                        <div className='flex gap-2 flex-col'>
                            <div>
                                <input
                                    onChange={handleChange}
                                    value={paymentform.name}
                                    name='name'
                                    type="text"
                                    className='w-full p-3 rounded-lg bg-slate-800'
                                    placeholder='Enter Name'
                                    required
                                />
                            </div>
                            <input
                                onChange={handleChange}
                                value={paymentform.message}
                                name='message'
                                type="text"
                                className='w-full p-3 rounded-lg bg-slate-800'
                                placeholder='Enter Message'
                                required
                            />

                            <input
                                onChange={handleChange}
                                value={paymentform.amount}
                                name="amount"
                                type="number"
                                className='w-full p-3 rounded-lg bg-slate-800'
                                placeholder='Enter Amount'
                                required
                                min="1"
                            />

                            <button
                                onClick={() => {
                                    const amt = Number.parseInt(paymentform.amount)
                                    if (amt && amt > 0) {
                                        pay(amt * 100)
                                    }
                                }}
                                type="button"
                                className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center disabled:bg-slate-600 disabled:cursor-not-allowed"
                                disabled={!paymentform.name || paymentform.name.length < 3 || !paymentform.message || paymentform.message.length < 4 || !paymentform.amount || paymentform.amount < 1}
                            >
                                Pay
                            </button>
                        </div>

                        <div className='flex flex-col md:flex-row gap-2 mt-5'>
                            <button className='bg-slate-800 p-3 rounded-lg hover:bg-slate-700' onClick={() => pay(1000)}>Pay ₹10</button>
                            <button className='bg-slate-800 p-3 rounded-lg hover:bg-slate-700' onClick={() => pay(2000)}>Pay ₹20</button>
                            <button className='bg-slate-800 p-3 rounded-lg hover:bg-slate-700' onClick={() => pay(3000)}>Pay ₹30</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default PaymentPage