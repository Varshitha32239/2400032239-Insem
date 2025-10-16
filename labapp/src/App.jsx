import React, { useState } from 'react'
import './index.css'

export default function App() {
    const [values, setValues] = useState({
        name: '',
        email: '',
        password: '',
        confirm: '',
        age: '',
        terms: false,
    })

    const [touched, setTouched] = useState({})
    const [submitted, setSubmitted] = useState(false)

    const validators = {
        name: v => v.trim().length >= 2 || 'Name must be at least 2 characters',
        email: v =>
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address',
        password: v =>
            v.length >= 8 || 'Password must be at least 8 characters',
        confirm: v => v === values.password || 'Passwords do not match',
        age: v => {
            if (v === '') return true
            const n = Number(v)
            return (!isNaN(n) && n >= 13) || 'You must be at least 13'
        },
        terms: v => v === true || 'You must accept the terms',
    }

    const getError = field => {
        const validator = validators[field]
        if (!validator) return null
        const result = validator(values[field])
        return result === true ? null : result
    }

    const errors = Object.keys(validators).reduce((acc, k) => {
        acc[k] = getError(k)
        return acc
    }, {})

    const isValid = Object.values(errors).every(e => e === null)

    function handleChange(e) {
        const { name, type } = e.target
        const value = type === 'checkbox' ? e.target.checked : e.target.value
        setValues(v => ({ ...v, [name]: value }))
    }

    function handleBlur(e) {
        setTouched(t => ({ ...t, [e.target.name]: true }))
    }

    function handleSubmit(e) {
        e.preventDefault()
        setTouched({
            name: true,
            email: true,
            password: true,
            confirm: true,
            age: true,
            terms: true,
        })
        if (!isValid) return
        // example success action
        setSubmitted(true)
        console.log('Submitted values:', values)
    }

    return (
        <div className="form-shell">
            <form className="form" onSubmit={handleSubmit} noValidate>
                <h2>Sign up</h2>

                <label>
                    Name
                    <input
                        name="name"
                        value={values.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Your name"
                    />
                    {touched.name && errors.name && (
                        <div className="error">{errors.name}</div>
                    )}
                </label>

                <label>
                    Email
                    <input
                        name="email"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="you@example.com"
                        type="email"
                    />
                    {touched.email && errors.email && (
                        <div className="error">{errors.email}</div>
                    )}
                </label>

                <label>
                    Password
                    <input
                        name="password"
                        value={values.password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        type="password"
                        placeholder="At least 8 characters"
                    />
                    {touched.password && errors.password && (
                        <div className="error">{errors.password}</div>
                    )}
                </label>

                <label>
                    Confirm password
                    <input
                        name="confirm"
                        value={values.confirm}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        type="password"
                        placeholder="Repeat password"
                    />
                    {touched.confirm && errors.confirm && (
                        <div className="error">{errors.confirm}</div>
                    )}
                </label>

                <label>
                    Age (optional)
                    <input
                        name="age"
                        value={values.age}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        type="number"
                        min="0"
                        placeholder="13+"
                    />
                    {touched.age && errors.age && (
                        <div className="error">{errors.age}</div>
                    )}
                </label>

                <label className="checkbox">
                    <input
                        name="terms"
                        checked={values.terms}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        type="checkbox"
                    />
                    I accept the terms
                </label>
                {touched.terms && errors.terms && (
                    <div className="error">{errors.terms}</div>
                )}

                <button type="submit" disabled={!isValid}>
                    Submit
                </button>

                {submitted && (
                    <div className="success">Form submitted successfully!</div>
                )}
            </form>
        </div>
    )
}
