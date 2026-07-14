import React, { useState } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    mobile: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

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

  const validateForm = () => {
    let newErrors = {};
    if (formData.firstName.trim() === "") {
      newErrors.firstName = "First name is required";
    }
    if (formData.lastName.trim() === "") {
      newErrors.lastName = "Last name is required";
    }
    if (formData.mobile.trim() === "") {
      newErrors.mobile = "Mobile number is required";
    }
    if (formData.email.trim() === "") {
      newErrors.email = "Email is required";
    }
    if (formData.password.trim() === "") {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
  };
  return (
    <>
      <section className="bg-gray-100 py-5">
        <div className="py-5 bg-linear-to-br from-slate-100 via-blue-50 to-indigo-100">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-gray-800">
              Get In <span className="text-blue-700">Touch</span>
            </h2>

            <p className="text-gray-500 mt-3">
              We'd love to hear from you. Send your enquiry and our experts will
              contact you shortly.
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-10 mx-5">
            <div className="bg-linear-to-br from-blue-900 via-indigo-800 to-slate-900 rounded-3xl  p-10 text-white shadow-2xl">
              <h2 className="text-4xl font-bold mb-4">Contact Information</h2>
              <p className="text-gray-300 mb-10 leading-6 text- font-medium">
                We are available Monday to Saturday. Feel free to contact us
                regarding any finance or loan related enquiry.
              </p>
              <div className="flex items-center gap-5 mt-5">
                <div className="bg-white/20 p-4 rounded-xl">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Phone</h4>
                  <p className="text-gray-300"> +91 9876543210</p>
                </div>
              </div>
              <div className="flex items-center gap-5 mt-5">
                <div className="bg-white/20 p-4 rounded-xl mt-2">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Email</h4>

                  <p className="text-gray-300">info@kumarfinance.com</p>
                </div>
              </div>
              <div className="flex items-center gap-5 mt-5">
                <div className="bg-white/20 p-4 rounded-xl mt-2">
                  <MapPin size={24} />
                </div>

                <div>
                  <h4 className="font-semibold text-lg">Office</h4>

                  <p className="text-gray-300">Kalyan West, Maharashtra</p>
                </div>
              </div>
              <div className="flex items-center gap-5 mt-5">
                <div className="bg-white/20 p-4 rounded-xl">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Working Hours</h4>

                  <p className="text-gray-300">Mon - Sat (9 AM - 7 PM)</p>
                </div>
              </div>
              <div className="flex mt-8 gap-5">
                <div className="bg-white p-3 rounded-full hover:bg-blue-500 transition cursor-pointer">
                  <FaFacebookF className="text-blue-600  hover:text-white" size={24} />
                </div>

                <div className="bg-white p-3 rounded-full hover:bg-pink-500 transition cursor-pointer">
                  <FaInstagram className="text-pink-500 hover:text-white" size={24} />
                </div>

                <div className="bg-white p-3 rounded-full hover:bg-blue-500 transition cursor-pointer">
                  <FaLinkedinIn className="text-blue-500 hover:text-white" size={24} />
                </div>
                <div className="bg-white p-3 rounded-full hover:bg-red-500 transition cursor-pointer">
                  <FaYoutube className="text-red-500 hover:text-white" size={24}/>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-3xl shadow-2xl p-10">
              <h2 className="text-3xl font-bold text-center text-gray-800">
                Contact Form
              </h2>
              <p className="text-center text-gray-500 mt-5 mb-10">
                Fill out the form below and we'll get back to you soon.
              </p>
              <form onSubmit={handleFormSubmit}>
                <div className="grid md:grid-cols-2 gap-6">
                  {/* First Name */}
                  <div>
                    <label className="block mb-2 font-semibold">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      placeholder="Enter First Name"
                      value={formData.firstName}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                    <label className="block mb-2 font-semibold">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Enter Last Name"
                      value={formData.lastName}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      onChange={handleInputChange}
                    />
                    {errors.lastName && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.lastName}
                      </p>
                    )}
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
                      onChange={handleInputChange}
                    />
                    {errors.mobile && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.mobile}
                      </p>
                    )}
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
                      onChange={handleInputChange}
                    />
                    {errors.email && (
                      <p className="text-red-600 text-sm mt-1">
                        {errors.email}
                      </p>
                    )}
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
                      onChange={handleInputChange}
                    />
                    {errors.password && (
                      <p className="text-red-600 text-sm mt-1">
                        {errors.password}
                      </p>
                    )}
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
                  <span className="text-blue-600 font-semibold">
                    {formData.email}
                  </span>{" "}
                  and my number is{" "}
                  <span className="text-blue-600 font-semibold">
                    {formData.mobile}
                  </span>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="mapInfo">
        <div className="mb-2">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d15068.361018597267!2d73.12314699655344!3d19.234897924080087!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1skalyan%20station%20map%20railway%20station!5e0!3m2!1sen!2sin!4v1784010345906!5m2!1sen!2sin"
            width="600"
            height="450"
            style="border:0;"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>
    </>
  );
};

export default Contact;
