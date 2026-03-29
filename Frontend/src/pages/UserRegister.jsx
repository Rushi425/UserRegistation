import React, { useState } from 'react'

const UserRegister = () => {
  const [step, setStep] = useState(1)
  const [errors, setErrors] = useState({})

  const [formData, setFormData] = useState({
    basicInfo: {
      fullName: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: ''
    },
    contactInfo: {
      mobile: '',
      altMobile: '',
      address: '',
      city: '',
      state: '',
      pincode: ''
    },
    personalInfo: {
      dob: '',
      gender: '',
      photo: null
    }
  })

  
  const handleChange = (section, e) => {
    const { name, value, files } = e.target
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [name]: files ? files[0] : value
      }
    }))
    // Clear error on change
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  
  const validateStep1 = () => {
    const { fullName, username, email, password, confirmPassword } = formData.basicInfo
    const newErrors = {}
    if (!fullName.trim()) newErrors.fullName = 'Full name is required'
    if (!username.trim()) newErrors.username = 'Username is required'
    if (!email.trim()) newErrors.email = 'Email is required'
    if (!password) newErrors.password = 'Password is required'
    else if (password.length < 6) newErrors.password = 'Password must be at least 6 characters'
    if (!confirmPassword) newErrors.confirmPassword = 'Please confirm your password'
    else if (password !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match'
    return newErrors
  }

  const validateStep2 = () => {
    const { mobile, address, city, state, pincode } = formData.contactInfo
    const newErrors = {}
    if (!mobile.trim()) newErrors.mobile = 'Mobile number is required'
    else if (!/^\d{10}$/.test(mobile)) newErrors.mobile = 'Enter a valid 10-digit mobile number'
    if (!address.trim()) newErrors.address = 'Address is required'
    if (!city.trim()) newErrors.city = 'City is required'
    if (!state) newErrors.state = 'Please select a state'
    if (!pincode.trim()) newErrors.pincode = 'Pincode is required'
    else if (!/^\d{6}$/.test(pincode)) newErrors.pincode = 'Enter a valid 6-digit pincode'
    return newErrors
  }

  const validateStep3 = () => {
    const { dob, gender } = formData.personalInfo
    const newErrors = {}
    if (!dob) newErrors.dob = 'Date of birth is required'
    if (!gender) newErrors.gender = 'Please select a gender'
    return newErrors
  }

  const nextStep = () => {
    let newErrors = {}
    if (step === 1) newErrors = validateStep1()
    if (step === 2) newErrors = validateStep2()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    setErrors({})
    setStep((prev) => Math.min(prev + 1, 3))
  }

  const prevStep = () => {
    setErrors({})
    setStep((prev) => Math.max(prev - 1, 1))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validateStep3()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    console.log('Form Submitted:', formData)
    alert('Registration Successful!')
  }

  const ErrorMsg = ({ field }) =>
    errors[field] ? (
      <p className="text-red-500 text-xs mt-1">{errors[field]}</p>
    ) : null

  const inputClass = (field) =>
    `p-2 border rounded w-full ${errors[field] ? 'border-red-500' : 'border-gray-300'}`

  return (
    <div className="w-full min-h-screen bg-cyan-100 flex flex-col items-center justify-center py-10">
      <h1 className="text-2xl font-bold mb-8 text-cyan-800">User Registration</h1>

      <div className="flex flex-row gap-10 items-start bg-white rounded-xl shadow-lg p-8">
        <div className="flex flex-col items-center pt-2">

          <div className={`h-10 w-10 rounded-full flex items-center justify-center font-bold
            ${step >= 1 ? 'bg-blue-500 text-white' : 'bg-gray-300 text-gray-600'}`}>
            {step > 1 ? '✓' : '1'}
          </div>
          <p className="text-xs mt-1 text-gray-500">Basic</p>
          <div className="w-1 h-16 bg-gray-300 overflow-hidden my-1">
            <div className="w-full bg-blue-500 transition-all duration-500"
              style={{ height: step > 1 ? '100%' : '0%' }}></div>
          </div>

          <div className={`h-10 w-10 rounded-full flex items-center justify-center font-bold
            ${step >= 2 ? 'bg-blue-500 text-white' : 'bg-gray-300 text-gray-600'}`}>
            {step > 2 ? '✓' : '2'}
          </div>
          <p className="text-xs mt-1 text-gray-500">Contact</p>
          <div className="w-1 h-16 bg-gray-300 overflow-hidden my-1">
            <div className="w-full bg-blue-500 transition-all duration-500"
              style={{ height: step > 2 ? '100%' : '0%' }}></div>
          </div>

       
          <div className={`h-10 w-10 rounded-full flex items-center justify-center font-bold
            ${step >= 3 ? 'bg-blue-500 text-white' : 'bg-gray-300 text-gray-600'}`}>
            {step > 3 ? '✓' : '3'}
          </div>
          <p className="text-xs mt-1 text-gray-500">Personal</p>
        </div>

        <form onSubmit={handleSubmit} className="w-80">
          {step === 1 && (
            <div className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-gray-700 mb-1">Basic Information</h2>
              <div>
                <input name="fullName" placeholder="Full Name"
                  value={formData.basicInfo.fullName}
                  onChange={(e) => handleChange('basicInfo', e)}
                  className={inputClass('fullName')} />
                <ErrorMsg field="fullName" />
              </div>
              <div>
                <input name="username" placeholder="Username"
                  value={formData.basicInfo.username}
                  onChange={(e) => handleChange('basicInfo', e)}
                  className={inputClass('username')} />
                <ErrorMsg field="username" />
              </div>

              <div>
                <input name="email" type="email" placeholder="Email"
                  value={formData.basicInfo.email}
                  onChange={(e) => handleChange('basicInfo', e)}
                  className={inputClass('email')} />
                <ErrorMsg field="email" />
              </div>

              <div>
                <input name="password" type="password" placeholder="Password"
                  value={formData.basicInfo.password}
                  onChange={(e) => handleChange('basicInfo', e)}
                  className={inputClass('password')} />
                <ErrorMsg field="password" />
              </div>

              <div>
                <input name="confirmPassword" type="password" placeholder="Confirm Password"
                  value={formData.basicInfo.confirmPassword}
                  onChange={(e) => handleChange('basicInfo', e)}
                  className={inputClass('confirmPassword')} />
                <ErrorMsg field="confirmPassword" />
              </div>

              <button type="button" onClick={nextStep}
                className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition">
                Next
              </button>
            </div>
          )}
    
          {step === 2 && (
            <div className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-gray-700 mb-1">Contact Information</h2>

              <div>
                <input name="mobile" placeholder="Mobile (10 digits)"
                  value={formData.contactInfo.mobile}
                  onChange={(e) => handleChange('contactInfo', e)}
                  className={inputClass('mobile')} />
                <ErrorMsg field="mobile" />
              </div>

              <div>
                <input name="altMobile" placeholder="Alternate Mobile (optional)"
                  value={formData.contactInfo.altMobile}
                  onChange={(e) => handleChange('contactInfo', e)}
                  className={inputClass('altMobile')} />
              </div>

              <div>
                <input name="address" placeholder="Address"
                  value={formData.contactInfo.address}
                  onChange={(e) => handleChange('contactInfo', e)}
                  className={inputClass('address')} />
                <ErrorMsg field="address" />
              </div>

              <div>
                <input name="city" placeholder="City"
                  value={formData.contactInfo.city}
                  onChange={(e) => handleChange('contactInfo', e)}
                  className={inputClass('city')} />
                <ErrorMsg field="city" />
              </div>

              <div>
                <select name="state"
                  value={formData.contactInfo.state}
                  onChange={(e) => handleChange('contactInfo', e)}
                  className={inputClass('state')}>
                  <option value="">Select State</option>
                  <option>Andhra Pradesh</option>
                  <option>Delhi</option>
                  <option>Gujarat</option>
                  <option>Karnataka</option>
                  <option>Maharashtra</option>
                  <option>Punjab</option>
                  <option>Rajasthan</option>
                  <option>Tamil Nadu</option>
                  <option>Uttar Pradesh</option>
                  <option>West Bengal</option>
                </select>
                <ErrorMsg field="state" />
              </div>

              <div>
                <input name="pincode" placeholder="Pincode (6 digits)"
                  value={formData.contactInfo.pincode}
                  onChange={(e) => handleChange('contactInfo', e)}
                  className={inputClass('pincode')} />
                <ErrorMsg field="pincode" />
              </div>

              <div className="flex justify-between">
                <button type="button" onClick={prevStep}
                  className="bg-gray-400 text-white p-2 rounded hover:bg-gray-500 transition">
                  Back
                </button>
                <button type="button" onClick={nextStep}
                  className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition">
                  Next
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-gray-700 mb-1">Personal Information</h2>

              <div>
                <label className="text-sm text-gray-500">Date of Birth</label>
                <input name="dob" type="date"
                  value={formData.personalInfo.dob}
                  onChange={(e) => handleChange('personalInfo', e)}
                  className={inputClass('dob')} />
                <ErrorMsg field="dob" />
              </div>

              <div>
                <select name="gender"
                  value={formData.personalInfo.gender}
                  onChange={(e) => handleChange('personalInfo', e)}
                  className={inputClass('gender')}>
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
                <ErrorMsg field="gender" />
              </div>

              <div>
                <label className="text-sm text-gray-500">Profile Photo (optional)</label>
                <input name="photo" type="file" accept="image/*"
                  onChange={(e) => handleChange('personalInfo', e)}
                  className="p-2 border border-gray-300 rounded w-full" />
              </div>

              <div className="flex justify-between">
                <button type="button" onClick={prevStep}
                  className="bg-gray-400 text-white p-2 rounded hover:bg-gray-500 transition">
                  Back
                </button>
                <button type="submit"
                  className="bg-green-500 text-white p-2 rounded hover:bg-green-600 transition">
                  Submit
                </button>
              </div>
            </div>
          )}

        </form>
      </div>
    </div>
  )
}

export default UserRegister