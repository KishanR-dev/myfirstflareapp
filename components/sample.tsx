// components/sample.tsx
"use client"

import { useState } from "react"
import { useAccount } from "wagmi"
import { useMarketplaceContract } from "@/hooks/useContract"

const SampleIntegration = () => {
  const { isConnected } = useAccount()
  const [title, setTitle] = useState("")
  const [price, setPrice] = useState("")
  const [removeId, setRemoveId] = useState("")

  const { data, actions, state } = useMarketplaceContract()

  const handleAdd = async () => {
    if (!title || !price) return
    await actions.addListing(title, price)
    setTitle("")
    setPrice("")
  }

  const handleRemove = async () => {
    if (!removeId) return
    await actions.removeListing(Number(removeId))
    setRemoveId("")
  }

  if (!isConnected)
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <p>Please connect your wallet.</p>
      </div>
    )

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Marketplace</h1>

      <div className="p-4 border rounded-lg">
        <h2 className="text-xl font-semibold mb-2">Add Listing</h2>
        <input
          type="text"
          placeholder="Title"
          className="w-full p-2 border rounded mb-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price (wei)"
          className="w-full p-2 border rounded mb-2"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <button
          onClick={handleAdd}
          disabled={state.isLoading}
          className="w-full p-2 bg-blue-600 text-white rounded"
        >
          {state.isLoading ? "Processing..." : "Add Listing"}
        </button>
      </div>

      <div className="p-4 border rounded-lg">
        <h2 className="text-xl font-semibold mb-2">Remove Listing</h2>
        <input
          type="number"
          placeholder="Listing ID"
          className="w-full p-2 border rounded mb-2"
          value={removeId}
          onChange={(e) => setRemoveId(e.target.value)}
        />
        <button
          onClick={handleRemove}
          disabled={state.isLoading}
          className="w-full p-2 bg-red-600 text-white rounded"
        >
          {state.isLoading ? "Removing..." : "Remove Listing"}
        </button>
      </div>

      <div className="p-4 border rounded-lg">
        <h2 className="text-xl font-semibold mb-3">Listings ({data.count})</h2>
        <ul className="space-y-3">
          {data.listings.map((l) => (
            <li key={String(l.id)} className="p-3 border rounded">
              <p><strong>ID:</strong> {String(l.id)}</p>
              <p><strong>Title:</strong> {l.title}</p>
              <p><strong>Price:</strong> {String(l.price)}</p>
              <p><strong>Active:</strong> {l.active ? "Yes" : "No"}</p>
            </li>
          ))}
        </ul>
      </div>

      {state.hash && (
        <div className="p-4 border rounded">
          <p><strong>Transaction:</strong> {state.hash}</p>
        </div>
      )}

      {state.error && (
        <div className="p-4 border border-red-600 rounded text-red-500">
          Error: {state.error.message}
        </div>
      )}
    </div>
  )
}

export default SampleIntegration
