
import React from 'react'
import {
    Box,
    Button,
    TextField,
    Typography,
    Paper,
    InputAdornment,
    Avatar
} from '@mui/material'

import {
    Person,
    Email,
    School,
    Phone,
    PersonAdd,
    RestartAlt
} from '@mui/icons-material'

import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { addStudent } from './services/AllApis'

import { useFormik } from 'formik'
import * as Yup from 'yup'

const Home = () => {

    const navigate = useNavigate()

    // Yup Validation Schema
    const validationSchema = Yup.object({
        studentName: Yup.string()
            .trim()
            .min(3, "Name must contain at least 3 characters")
            .required("Name is required"),

        email: Yup.string()
            .email("Enter a valid email")
            .required("Email is required"),

        course: Yup.string()
            .trim()
            .required("Course is required"),

        phoneNumber: Yup.string()
            .matches(/^[0-9]{10}$/, "Enter a valid 10 digit phone number")
            .required("Phone number is required")
    })

    // Formik Configuration
    const formik = useFormik({
        initialValues: {
            studentName: "",
            email: "",
            course: "",
            phoneNumber: ""
        },

        validationSchema,

        onSubmit: async (values, { resetForm, setSubmitting }) => {

            try {
                console.log("Form submitted:", values)

                const reqBody = {
                    ...values,
                    phoneNumber: Number(values.phoneNumber)
                }

                const apiResponse = await addStudent(reqBody)

                console.log("API Response:", apiResponse)

                if (apiResponse.status === 201) {
                    toast.success("Student added successfully")
                    resetForm()
                    navigate('/student-details')
                } else {
                    toast.error("Failed to add student")
                }

            } catch (error) {
                console.log("Error:", error.response || error)
                toast.error("Failed to add student")
            } finally {
                setSubmitting(false)
            }
        }
    })

    return (
        <Box
            sx={{
                minHeight: '100vh',
                background: 'linear-gradient(135deg, #eef2ff 0%, #f5f3ff 50%, #e0f2fe 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: 3
            }}
        >

            <Paper
                elevation={0}
                sx={{
                    width: '100%',
                    maxWidth: 550,
                    p: { xs: 3, sm: 5 },
                    borderRadius: 4,
                    background: '#ffffff',
                    boxShadow: '0 15px 50px rgba(79, 70, 229, 0.12)'
                }}
            >

                {/* Header */}
                <Box sx={{ textAlign: 'center', mb: 4 }}>

                    <Avatar
                        sx={{
                            width: 65,
                            height: 65,
                            mx: 'auto',
                            mb: 2,
                            background: 'linear-gradient(135deg, #4f46e5, #7c3aed)'
                        }}
                    >
                        <PersonAdd sx={{ fontSize: 32 }} />
                    </Avatar>

                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 800,
                            color: '#1e293b',
                            mb: 1
                        }}
                    >
                        Student Management
                    </Typography>

                    <Typography
                        variant="body2"
                        sx={{ color: '#64748b' }}
                    >
                        Add a new student to your management system
                    </Typography>

                </Box>

                {/* Form */}
                <Box
                    component="form"
                    onSubmit={formik.handleSubmit}
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2.5
                    }}
                >

                    {/* Name */}
                    <TextField
                        label="Full Name"
                        placeholder="Enter student name"
                        fullWidth
                        name="studentName"
                        value={formik.values.studentName}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.studentName && Boolean(formik.errors.studentName)}
                        helperText={formik.touched.studentName && formik.errors.studentName}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Person color="action" />
                                </InputAdornment>
                            )
                        }}
                    />

                    {/* Email */}
                    <TextField
                        label="Email Address"
                        placeholder="Enter email address"
                        type="email"
                        fullWidth
                        name="email"
                        value={formik.values.email}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.email && Boolean(formik.errors.email)}
                        helperText={formik.touched.email && formik.errors.email}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Email color="action" />
                                </InputAdornment>
                            )
                        }}
                    />

                    {/* Course */}
                    <TextField
                        label="Course"
                        placeholder="Enter course name"
                        fullWidth
                        name="course"
                        value={formik.values.course}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.course && Boolean(formik.errors.course)}
                        helperText={formik.touched.course && formik.errors.course}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <School color="action" />
                                </InputAdornment>
                            )
                        }}
                    />

                    {/* Phone */}
                    <TextField
                        label="Phone Number"
                        placeholder="Enter 10 digit phone number"
                        type="tel"
                        fullWidth
                        name="phoneNumber"
                        value={formik.values.phoneNumber}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.phoneNumber && Boolean(formik.errors.phoneNumber)}
                        helperText={formik.touched.phoneNumber && formik.errors.phoneNumber}
                        inputProps={{
                            maxLength: 10,
                            inputMode: 'numeric'
                        }}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Phone color="action" />
                                </InputAdornment>
                            )
                        }}
                    />

                    {/* Buttons */}
                    <Box
                        sx={{
                            display: 'flex',
                            gap: 2,
                            mt: 1
                        }}
                    >

                        {/* Submit Button */}
                        <Button
                            type="submit"
                            variant="contained"
                            fullWidth
                            disabled={formik.isSubmitting}
                            startIcon={<PersonAdd />}
                            sx={{
                                py: 1.6,
                                borderRadius: 2.5,
                                textTransform: 'none',
                                fontSize: 16,
                                fontWeight: 700,
                                background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                                boxShadow: '0 6px 18px rgba(79, 70, 229, 0.25)',
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #4338ca, #6d28d9)',
                                    boxShadow: '0 8px 22px rgba(79, 70, 229, 0.35)'
                                }
                            }}
                        >
                            {formik.isSubmitting ? "Adding..." : "Add Student"}
                        </Button>

                        {/* Reset Button */}
                        <Button
                            type="button"
                            variant="outlined"
                            fullWidth
                            startIcon={<RestartAlt />}
                            onClick={() => formik.resetForm()}
                            sx={{
                                py: 1.6,
                                borderRadius: 2.5,
                                textTransform: 'none',
                                fontSize: 16,
                                fontWeight: 700,
                                color: '#64748b',
                                borderColor: '#cbd5e1',
                                '&:hover': {
                                    borderColor: '#4f46e5',
                                    color: '#4f46e5',
                                    background: '#eef2ff'
                                }
                            }}
                        >
                            Reset
                        </Button>

                    </Box>

                    {/* View Students */}
                    <Button
                        type="button"
                        variant="text"
                        onClick={() => navigate('/student-details')}
                        sx={{
                            textTransform: 'none',
                            color: '#64748b',
                            fontWeight: 600
                        }}
                    >
                        View All Students →
                    </Button>

                </Box>

                <Typography
                    variant="caption"
                    sx={{
                        display: 'block',
                        textAlign: 'center',
                        color: '#94a3b8',
                        mt: 3
                    }}
                >
                    Student Management System © 2026
                </Typography>

            </Paper>

        </Box>
    )
}

export default Home
