// hooks/useContract.ts
"use client"

import { useState, useEffect } from "react"
import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi"
import { contractABI, contractAddress } from "@/lib/contract"

export interface Listing {
  id: bigint
  owner: string
  title: string
  price: bigint
  active: boolean
}

export const useMarketplaceContract = () => {
  const { address } = useAccount()
  const [isLoading, setIsLoading] = useState(false)
  const [listings, setListings] = useState<Listing[]>([])

  const { data: count, refetch: refetchCount } = useReadContract({
    address: contractAddress,
    abi: contractABI,
    functionName: "listingCount",
  })

  const { writeContractAsync, data: hash, error, isPending } = useWriteContract()

  const { isLoading: isConfirming, isSuccess: isConfirmed } =
    useWaitForTransactionReceipt({ hash })

  useEffect(() => {
    const loadListings = async () => {
      if (!count) return
      const total = Number(count)
      const fetched: Listing[] = []

      for (let i = 0; i < total; i++) {
        try {
          const data: any = await useReadContract({
            address: contractAddress,
            abi: contractABI,
            functionName: "listings",
            args: [BigInt(i)],
          }).refetch()

          if (data?.data) fetched.push(data.data as Listing)
        } catch {}
      }

      setListings(fetched)
    }

    loadListings()
  }, [count])

  const addListing = async (title: string, price: string) => {
    if (!title || !price) return

    try {
      setIsLoading(true)
      await writeContractAsync({
        address: contractAddress,
        abi: contractABI,
        functionName: "addListing",
        args: [title, BigInt(price)],
      })
    } finally {
      setIsLoading(false)
    }
  }

  const removeListing = async (id: number) => {
    try {
      setIsLoading(true)
      await writeContractAsync({
        address: contractAddress,
        abi: contractABI,
        functionName: "removeListing",
        args: [BigInt(id)],
      })
    } finally {
      setIsLoading(false)
    }
  }

  return {
    data: {
      count: count ? Number(count) : 0,
      listings,
    },
    actions: {
      addListing,
      removeListing,
    },
    state: {
      isLoading: isLoading || isPending || isConfirming,
      isPending,
      isConfirming,
      isConfirmed,
      hash,
      error,
    },
  }
}
