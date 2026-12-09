
import React, { useEffect, useState } from 'react'

import {
    deleteStudent,
    getStudent,
    updateStudent
} from './services/AllApis'

import {
    Box,
    Button,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    TextField,
    Typography,
    Paper,
    Avatar,
    Chip,
    IconButton,
    Modal,
    InputAdornment
} from '@mui/material'

import {
    Delete,
    Edit,
    Person,
    Email,
    School,
    Phone,
    Close,
    Groups
} from '@mui/icons-material'

import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

import { useFormik } from 'formik'
import * as Yup from 'yup'

const StudentDetails = () => {

    const navigate = useNavigate()

    const [student, setStudent] = useState([])
    const [open, setOpen] = useState(false)
    const [editStudent, setEditStudent] = useState("")

    // Fetch Students
    const getStudentDetails = async () => {
        try {
            const response = await getStudent()

            console.log("Fetched students:", response.data)

            if (response.status === 200) {
                // Handles both array responses and { students: [] }
                const studentData = Array.isArray(response.data)
                    ? response.data
                    : response.data.students || []

                setStudent(studentData)
            } else {
                toast.error("Failed to fetch students")
            }

        } catch (error) {
            console.log(error)
            toast.error("Failed to fetch students")
        }
    }

    useEffect(() => {
        getStudentDetails()
    }, [])

    // Delete Student
    const onDeleteClick = async (id) => {
        try {
            const apiResponse = await deleteStudent(id)

            if (apiResponse.status === 200) {
                toast.success("Student deleted successfully")
                getStudentDetails()
            } else {
                toast.error("Failed to delete student")
            }

        } catch (error) {
            console.log(error)
            toast.error("Failed to delete student")
        }
    }

    // Close Modal
    const handleClose = () => {
        setOpen(false)
        setEditStudent("")
        formik.resetForm()
    }

    // Formik Configuration
    const formik = useFormik({

        initialValues: {
            studentName: "",
            email: "",
            course: "",
            phoneNumber: ""
        },

        validationSchema: Yup.object({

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
                .matches(/^[0-9]{10}$/, "Phone number must contain exactly 10 digits")
                .required("Phone number is required")

        }),

        onSubmit: async (values, { setSubmitting }) => {

            try {
                const reqBody = {
                    ...values,
                    phoneNumber: Number(values.phoneNumber)
                }

                const apiResponse = await updateStudent(editStudent, reqBody)

                if (apiResponse.status === 200) {
                    toast.success("Student updated successfully")
                    handleClose()
                    getStudentDetails()
                } else {
                    toast.error("Failed to update student")
                }

            } catch (error) {
                console.log(error)
                toast.error("Failed to update student")
            } finally {
                setSubmitting(false)
            }
        }
    })

    // Open Edit Modal
    const handleOpen = (eachStudent) => {

        setEditStudent(eachStudent.id)

        formik.setValues({
            studentName: eachStudent.studentName || eachStudent.name || "",
            email: eachStudent.email || "",
            course: eachStudent.course || "",
            phoneNumber: String(eachStudent.phoneNumber || eachStudent.phone || "")
        })

        formik.setTouched({})
        formik.setErrors({})

        setOpen(true)
    }

    return (

        <Box
            sx={{
                minHeight: '100vh',
                background: 'linear-gradient(135deg, #eef2ff 0%, #f5f3ff 50%, #e0f2fe 100%)',
                p: { xs: 2, md: 5 }
            }}
        >

            {/* Header */}
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 2,
                    mb: 4
                }}
            >

                <Box>
                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 800,
                            color: '#1e293b',
                            mb: 1
                        }}
                    >
                        Student Details
                    </Typography>

                    <Typography color="text.secondary">
                        Manage, edit and view all registered students.
                    </Typography>
                </Box>

                <Button
                    variant="contained"
                    onClick={() => navigate('/')}
                    startIcon={<Person />}
                    sx={{
                        background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                        borderRadius: 2,
                        px: 3,
                        py: 1.3,
                        textTransform: 'none',
                        fontWeight: 600,
                        '&:hover': {
                            background: 'linear-gradient(135deg, #4338ca, #6d28d9)'
                        }
                    }}
                >
                    Add Student
                </Button>

            </Box>

            {/* Student Count */}
            <Paper
                elevation={0}
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    p: 2.5,
                    mb: 3,
                    borderRadius: 3,
                    maxWidth: 250,
                    boxShadow: '0 5px 20px rgba(79,70,229,0.08)'
                }}
            >

                <Avatar
                    sx={{
                        bgcolor: '#ede9fe',
                        color: '#6d28d9',
                        width: 50,
                        height: 50
                    }}
                >
                    <Groups />
                </Avatar>

                <Box>
                    <Typography variant="h5" fontWeight={800} color="#1e293b">
                        {student.length}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                        Total Students
                    </Typography>
                </Box>

            </Paper>

            {/* Student Table */}
            <Paper
                elevation={0}
                sx={{
                    borderRadius: 3,
                    overflow: 'hidden',
                    boxShadow: '0 10px 35px rgba(79,70,229,0.08)'
                }}
            >

                <Box sx={{ p: 3 }}>
                    <Typography variant="h6" fontWeight={700} color="#1e293b">
                        Registered Students
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                        Complete list of student information
                    </Typography>
                </Box>

                <Box sx={{ overflowX: 'auto' }}>

                    <Table sx={{ minWidth: 750 }}>

                        <TableHead>
                            <TableRow sx={{ bgcolor: '#f5f3ff' }}>

                                {['Student', 'Email', 'Course', 'Phone Number', 'Actions'].map((heading) => (

                                    <TableCell
                                        key={heading}
                                        sx={{
                                            fontWeight: 700,
                                            color: '#475569',
                                            py: 2
                                        }}
                                    >
                                        {heading}
                                    </TableCell>

                                ))}

                            </TableRow>
                        </TableHead>

                        <TableBody>

                            {student.length > 0 ? (

                                student.map((eachStudent, index) => (

                                    <TableRow
                                        key={eachStudent.id || index}
                                        hover
                                        sx={{
                                            '&:hover': {
                                                bgcolor: '#fafaff'
                                            }
                                        }}
                                    >

                                        {/* Student Name */}
                                        <TableCell>
                                            <Box
                                                sx={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: 1.5
                                                }}
                                            >

                                                <Avatar
                                                    sx={{
                                                        bgcolor: '#ede9fe',
                                                        color: '#6d28d9',
                                                        fontWeight: 700
                                                    }}
                                                >
                                                    {(eachStudent.studentName || eachStudent.name || "?")
                                                        .charAt(0)
                                                        .toUpperCase()}
                                                </Avatar>

                                                <Typography fontWeight={600} color="#334155">
                                                    {eachStudent.studentName || eachStudent.name || "-"}
                                                </Typography>

                                            </Box>
                                        </TableCell>

                                        {/* Email */}
                                        <TableCell>
                                            {eachStudent.email || "-"}
                                        </TableCell>

                                        {/* Course */}
                                        <TableCell>
                                            <Chip
                                                label={eachStudent.course || "-"}
                                                size="small"
                                                sx={{
                                                    bgcolor: '#e0e7ff',
                                                    color: '#4338ca',
                                                    fontWeight: 600
                                                }}
                                            />
                                        </TableCell>

                                        {/* Phone */}
                                        <TableCell>
                                            {eachStudent.phoneNumber || eachStudent.phone || "-"}
                                        </TableCell>

                                        {/* Actions */}
                                        <TableCell>

                                            <Box sx={{ display: 'flex', gap: 1 }}>

                                                <IconButton
                                                    onClick={() => handleOpen(eachStudent)}
                                                    sx={{
                                                        bgcolor: '#ede9fe',
                                                        color: '#6d28d9',
                                                        '&:hover': {
                                                            bgcolor: '#ddd6fe'
                                                        }
                                                    }}
                                                >
                                                    <Edit fontSize="small" />
                                                </IconButton>

                                                <IconButton
                                                    onClick={() => onDeleteClick(eachStudent.id)}
                                                    sx={{
                                                        bgcolor: '#fee2e2',
                                                        color: '#dc2626',
                                                        '&:hover': {
                                                            bgcolor: '#fecaca'
                                                        }
                                                    }}
                                                >
                                                    <Delete fontSize="small" />
                                                </IconButton>

                                            </Box>

                                        </TableCell>

                                    </TableRow>

                                ))

                            ) : (

                                <TableRow>
                                    <TableCell colSpan={5} align="center" sx={{ py: 6 }}>

                                        <Groups sx={{ fontSize: 50, color: '#cbd5e1', mb: 1 }} />

                                        <Typography color="text.secondary">
                                            No students found
                                        </Typography>

                                    </TableCell>
                                </TableRow>

                            )}

                        </TableBody>

                    </Table>

                </Box>

            </Paper>

            {/* Edit Student Modal */}
            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="edit-student-title"
            >

                <Paper
                    elevation={10}
                    sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: { xs: '90%', sm: 450 },
                        maxHeight: '90vh',
                        overflowY: 'auto',
                        p: 4,
                        borderRadius: 4,
                        outline: 'none'
                    }}
                >

                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            mb: 1
                        }}
                    >

                        <Typography
                            id="edit-student-title"
                            variant="h5"
                            fontWeight={800}
                            color="#1e293b"
                        >
                            Edit Student
                        </Typography>

                        <IconButton onClick={handleClose}>
                            <Close />
                        </IconButton>

                    </Box>

                    <Typography color="text.secondary" sx={{ mb: 3 }}>
                        Update the student's information below.
                    </Typography>

                    {/* Formik Form */}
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
                            label="Student Name"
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

                        {/* Update Button */}
                        <Button
                            type="submit"
                            variant="contained"
                            fullWidth
                            disabled={formik.isSubmitting}
                            sx={{
                                py: 1.5,
                                mt: 1,
                                borderRadius: 2,
                                fontWeight: 700,
                                fontSize: 15,
                                textTransform: 'none',
                                background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #4338ca, #6d28d9)'
                                }
                            }}
                        >
                            {formik.isSubmitting ? "Updating..." : "Update Student"}
                        </Button>

                    </Box>

                </Paper>

            </Modal>

        </Box>
    )
}

export default StudentDetails
