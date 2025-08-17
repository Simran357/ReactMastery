import React, { useRef, useState } from 'react'

const OtpInput = () => {
    const otp_Length = 4
    const [display, setDisplay] = useState()
    const inputRefs = useRef([]) 
    const [Otp, setOtp] = useState(Array(otp_Length).fill(""))
    const handleBlur = (e,index) => {
        if (Otp.length === index -1 ) {
            e.preventDefault()
            handlSave()
            // setOtp(prev => prev.map((value)=> value[index]=== ''))
            setOtp(["", "", "", ""])
    }
    }
    const handlSave = (e) => {
        e.preventDefault()
        const finalOtp = Otp.join("")
        setDisplay(finalOtp)
        setOtp(Array(otp_Length).fill(""))
        inputRefs.current[0]?.focus()
    }
    console.log(Otp)
    console.log(display)
    const handleKey = (e,index) => {
        if (e.key === 'Backspace') {
            e.preventDefault()
            const newOtp = [...Otp]
            if (newOtp[index]) {
                newOtp[index] = ""
            } else if (index > 0) {
                inputRefs.current[index - 1]?.focus()
                newOtp[index - 1] = ""; 
            }
            setOtp(newOtp);
        }
        if (e.key === 'Enter') {
            e.preventDefault()
            handlSave()
        }
    }

    const handlePaste = (e) => {
        const pastedData = e.clipboardData.getData('text').slice(0, otp_Length);
        const newOtp = pastedData.split('').concat(Array(otp_Length - pastedData.length).fill(''));
        setOtp(newOtp);
        inputRefs.current[otp_Length - 1]?.focus();
    };
    const handleChange = (e, index) => {
        e.preventDefault()
        const value = e.target.value

         if (!/^\d?$/.test(value)) return;
        const newOtp = [...Otp]
        newOtp[index] = value
        setOtp(newOtp);
 if (value && index < otp_Length - 1) {
        inputRefs.current[index + 1]?.focus();
    }

    }
    return (
        <>
            <div
                className="flex flex-col items-center p-6 bg-white shadow-lg rounded-xl max-w-lg mx-auto mt-8">
                <form
                    className="flex flex-row items-center p-6 gap-2 bg-gray-50 shadow-xl rounded-3xl max-w-lg mx-auto "

                >
                    {Otp.map((value, index) => (
                        <>
                            <input
                                key={index}
                                ref={(el) => (inputRefs.current[index] = el)}
                                onPaste={handlePaste}
                                value={value}
                                inputMode="numeric"
                                onBlur={(e)=>handleBlur(e,index)}
                                onKeyDown={(e)=>handleKey(e,index)}
                                maxLength={1}
                               onChange = {(e) => handleChange(e, index)}

                                className="w-12 h-12 text-center text-xl mx-1 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                            />

                        </>
                    ))}

                    <button
                        onClick={handlSave}
                        className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-2 rounded-xl text-sm font-medium shadow-lg hover:scale-105 transition"
                        >save
                    </button>
                </form>
                <div>{display && (
                    <p className="mt-4 text-lg font-semibold text-green-600">
                        OTP Entered: {display}
                    </p>
                )}
</div>
            </div>
        </>
    );
}

export default OtpInput