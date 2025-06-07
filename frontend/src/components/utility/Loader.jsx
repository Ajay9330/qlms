import React from 'react'

export const Loader = () => {
  return (
    <div className=' absolute top-0 left-0   h-screen w-screen bg-black/80 justify-center z-50  flex items-center'><span className="loading loading-infinity loading-xl scale-200  "style={{ animation: 'loaderAnim 3s infinite alternate' }}></span>
</div>
  )
}
