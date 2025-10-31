import React, { useState } from "react";
import {toast} from "react-hot-toast";
import { AiOutlineEye, AiOutlineEyeInvisible} from "react-icons/ai";
import {useNavigate} from "react-router-dom";

const SignUpForm = ({setIsLoggedIn}) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        firstName:"",
        lastName:"",
        email:"",
        password:"",
        confirmPassword:""
    })
 
    const [accountType,setAccountType] = useState("student");

    function changeHandler(event) {
        setFormData( (prevData) => (
            {
                ...prevData,
                [event.target.name] : event.target.value
            }
        ))
    }

    const [showPassword,setShowPassword] = useState(false);

    function submitHandler(event){
        event.preventDefault();
        if(formData.password !== formData.confirmPassword){
            toast.error("Password does not match");
            return;
        }
        setIsLoggedIn(true) 
        toast.success("Account Created Successfully")
        navigate("/dashboard")
    }

    return(
        <div>

            <div className="flex bg-gray-800 p-1 my-6 rounded-full max-w-max gap-x-1">
                <button className={`${accountType=== "student" ?
                " bg-gray-900 text-gray-50 rounded-full w-full" :
            " bg-transparent text-gray-50} py-2 px-5 rounded-full transition-all duration-200"}`}
                onClick={() => setAccountType("student")}>
                    Student
                </button>
                <button className={`${accountType=== "instructor" ?
                " bg-gray-900 text-gray-50 rounded-full w-full" :
            " bg-transparent text-gray-50} py-2 px-5 rounded-full transition-all duration-200"}`}
                onClick={() => setAccountType("instructor")}>
                    Instructor 
                </button>
            </div>

            <form onSubmit={submitHandler}>

                <div className="flex gap-x-4 mt-[10px]">
                    <label className="w-full">
                        <p className="text-[0.875] text-gray-50 mb-1 leading-[1.375rem]">
                            First Name<sup className="text-pink-500">*</sup></p>
                        <input 
                        required
                        type="text"
                        name="firstName"
                        onChange={changeHandler}
                        placeholder="Enter First Name"
                        value={formData.firstName}
                        className=" bg-gray-900 rounded-[0.5rem] text-gray-50 w-full p-[12px]"/>
                    </label>

                    <label className="w-full">
                        <p className="text-[0.875] text-gray-50 mb-1 leading-[1.375rem]">
                            Last Name<sup className="text-pink-500">*</sup></p>
                        <input 
                        required
                        type="text"
                        name="lastName"
                        onChange={changeHandler}
                        placeholder="Enter Last Name"
                        value={formData.lastName}
                        className=" bg-gray-900 rounded-[0.5rem] text-gray-50 w-full p-[12px]"/>
                    </label>
                </div>

                <div className="w-full mt-[10px]">
                <label className="w-full mt-[10px]">
                    <p className="text-[0.875] text-gray-50 mb-1 leading-[1.375rem]">
                        Email Address<sup className="text-pink-500">*</sup></p>
                    <input 
                    required
                    type="email"
                    name="email"
                    onChange={changeHandler}
                    placeholder="Enter Email Address"
                    value={formData.email}
                    className=" bg-gray-900 rounded-[0.5rem] text-gray-50 w-full p-[12px]"/>
                </label>
                </div>

                <div className="flex gap-x-4 mt-[10px]">
                    <label className="w-full relative">
                        <p className="text-[0.875] text-gray-50 mb-1 leading-[1.375rem]">
                            Create Password<sup className="text-pink-500">*</sup></p>
                        <input 
                        required
                        type={showPassword ? ("text") : ("password")}
                        name="password"
                        onChange={changeHandler}
                        placeholder="Enter Password"
                        value={formData.password}
                        className=" bg-gray-900 rounded-[0.5rem] text-gray-50 w-full p-[12px]"/>

                        <span className="absolute right-3 top-[38px] cursor-pointer"
                        onClick={() => setShowPassword((prev) => !prev)}>
                            {showPassword ? 
                            (<AiOutlineEyeInvisible fontSize={24} fill="#AFB2BF"/>) : 
                            (<AiOutlineEye fontSize={24} fill="#AFB2BF"/>)}
                        </span>
                    </label>

                    <label className="w-full relative">
                        <p className="text-[0.875] text-gray-50 mb-1 leading-[1.375rem]">
                            Confirm Password<sup className="text-pink-500">*</sup></p>
                        <input 
                        required
                        type={showPassword ? ("text") : ("password")}
                        name="confirmPassword"
                        onChange={changeHandler}
                        placeholder="Confirm Password"
                        value={formData.confirmPassword}
                        className=" bg-gray-900 rounded-[0.5rem] text-gray-50 w-full p-[12px]"/>

                        <span className="absolute right-3 top-[38px] cursor-pointer"
                        onClick={() => setShowPassword((prev) => !prev)}>
                            {showPassword ?
                             (<AiOutlineEyeInvisible fontSize={24} fill="#AFB2BF"/>) 
                            : (<AiOutlineEye fontSize={24} fill="#AFB2BF"/>)}
                        </span>
                        
                    </label>
                </div>

                <button className=" bg-yellow-400 rounded-[8px] font-medium text-gray-900 py-[8px] px-[12px] mt-6 w-full">
                    Create Account
                </button>
               
            </form>

        </div>
    )
}

export default SignUpForm;