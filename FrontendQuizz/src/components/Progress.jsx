import React from 'react'

const Progress = ({percentage}) => {

    return (
        <>
            <div className='w-full h-4 bg-gray-300'>
                <div className='h-4 bg-yellow-300 transition 300' style={{ width: `${percentage}%`}}>

                </div>
            </div>
        </>
    )
}

export default Progress
