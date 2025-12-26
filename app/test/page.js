"use client"
import { useSession } from "next-auth/react"

export default function TestPage() {
  const { data: session, status } = useSession()

  return (
    <div className="text-white p-10">
      <h1 className="text-3xl mb-4">Session Debug</h1>
      <div className="bg-slate-800 p-4 rounded">
        <p><strong>Status:</strong> {status}</p>
        <pre className="mt-4 overflow-auto">
          {JSON.stringify(session, null, 2)}
        </pre>
      </div>
    </div>
  )
}