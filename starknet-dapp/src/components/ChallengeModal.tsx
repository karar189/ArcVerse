//@ts-nocheck
import React from "react"

const ChallengeModal = ({
  show,
  onClose,
  children,
}: {
  show: boolean
  onClose: () => void
  children: React.ReactNode
}) => {
  if (!show) return null

  return (
    <div className="fixed  inset-0 z-50 bg-[#0A0A1A]/95 backdrop-blur-md overflow-y-auto">
      <div className="min-h-screen py-6 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
       

        {/* Custom content here */}
        {children}
      </div>
    </div>
  )
}

export default ChallengeModal
