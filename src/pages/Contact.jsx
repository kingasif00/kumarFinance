import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    mobile: "",
    email: "",
    password: ""
  });
 const[errors,setErrors] = useState({})

  const handleInputChange = (e) => {
  const { name, value } = e.target;

  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));
};

  const handleFormSubmit = (event) => {
  event.preventDefault();
   if (validateForm()) {
    console.log(formData);
  }
};

const validateForm = () =>{
  let newErrors  = {};
  if(formData.firstName.trim()=== ""){
    newErrors.firstName = "First name is required";
  }
  if(formData.lastName.trim()=== ""){
    newErrors.lastName = "Last name is required";
  }
  if(formData.mobile.trim()=== ""){
    newErrors.mobile = "Mobile number is required";
  }
  if(formData.email.trim() === ""){
    
    newErrors.email = "Email is required";

  }
  if(formData.password.trim() === ""){
    newErrors.password = "Password is required";
  }
  
  setErrors(newErrors);
}
  return (
    <>
      <section className="bg-gray-100 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white shadow-xl rounded-xl p-8">
            <h2 className="text-3xl font-bold text-center text-blue-700 mb-2">
              Contact Form
            </h2>

            <p className="text-center text-gray-500 mb-8">
              Fill out the form and we'll get back to you soon.
            </p>

            <form onSubmit={handleFormSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                {/* First Name */}
                <div>
                  <label className="block mb-2 font-semibold">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    placeholder="Enter First Name"
                    value={formData.firstName}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                    onChange={handleInputChange}
                  />
                  {errors.firstName && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.firstName}
                    </p>
                  )}
                </div>

                {/* Last Name */}
                <div>
                  <label className="block mb-2 font-semibold">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Enter Last Name"
                    value={formData.lastName}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                    onChange={handleInputChange}
                  />
                  {errors.lastName && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.lastName}</p>
                  ) }
                </div>

                {/* Mobile */}
                <div>
                  <label className="block mb-2 font-semibold">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    name="mobile"
                    placeholder="Enter Mobile Number"
                    value={formData.mobile}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                    onChange={handleInputChange}
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block mb-2 font-semibold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                    onChange={handleInputChange}
                  />
                </div>

                {/* Password */}
                <div className="md:col-span-2">
                  <label className="block mb-2 font-semibold">Password</label>
                  <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={formData.password}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="mt-8 text-center">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition duration-300"
                >
                  Submit
                </button>
              </div>
            </form>
            <div className="mt-6">
              <p className="text-black text-lg">
                Hello my name is{" "}
                <span className="text-blue-600 font-semibold">
                  {formData.firstName} {formData.lastName}
                </span>{" "}
                and my email is{" "}
                <span className="text-blue-600 font-semibold">{formData.email}</span> and
                my number is{" "}
                <span className="text-blue-600 font-semibold">
                  {formData.mobile}
                </span>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
