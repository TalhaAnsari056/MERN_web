import React from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import {
    Box,
    Button,
    TextField,
    Typography,
    Stack,
    RadioGroup,
    FormControlLabel,
    Radio,
} from "@mui/material";
import Container from "@mui/material/Container";
import IconButton from '@mui/material/IconButton';
import Input from '@mui/material/Input';
import FilledInput from '@mui/material/FilledInput';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import InputAdornment from '@mui/material/InputAdornment';
import FormHelperText from '@mui/material/FormHelperText';
import FormControl from '@mui/material/FormControl';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import LocalPostOfficeRoundedIcon from '@mui/icons-material/LocalPostOfficeRounded';
import HttpsRoundedIcon from '@mui/icons-material/HttpsRounded';
import image from './image.png'
import { Link, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from "yup";

const SignUp = () => {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = React.useState(false);

    const handleClickShowPassword = () => setShowPassword((show) => !show);

    const handleMouseDownPassword = (event) => {
        event.preventDefault();
    };

    const handleMouseUpPassword = (event) => {
        event.preventDefault();
    };
    const schema = yup.object({
        username: yup.string().required().min(3).trim(),
        email: yup.string().required().matches(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, 'Invalid email'),
        password: yup.string().required().min(6).trim(),
    });

    const { register,
        handleSubmit,
        watch,
        reset,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    });

    const onSubmit = (data) => {
        console.log(data);

        toast.promise(
               axios.post('http://localhost:5000/api/signup', data),
            {
                pending: 'Signing Up...',
                success: {
                    render() {
                        reset();
                        navigate('/dashboard', { replace: true });
                        return "Successfully Signed up 👌";
                    }
                },
                error: {
                    render({ data }) {
                        return data?.response?.data?.message || 'Try Sign Up again 🤯';
                    }
                }
            },
        )

    }

    return (
        <>
            <div className=' w-210 h-130 flex justify-center items-center gap-15 border-0.9 ml-60 mt-6 shadow-[0_4px_10px_rgba(54,69,79,0.6)] rounded-lg '>
                <div className='flex  justify-center ml-20'>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Stack spacing={5}>
                            <Typography variant='h4' >
                                <strong>
                                    SignUp
                                </strong>
                            </Typography>
                            <div className='flex items-center gap-4'>
                                <div className='mt-5'>
                                    <PersonRoundedIcon />
                                </div>
                                <TextField
                                    sx={{ width: 300 }}
                                    id="standard-basic"
                                    label="Username"
                                    variant="standard"
                                    // type='text'
                                    {...register('username')}
                                    error={errors?.username}
                                    helperText={errors.username ? `${(errors?.username?.message)}` : ''}
                                    onChange={(e) => {
                                        console.log(e.target.value);
                                        (errors.username) ?
                                            console.log(errors.username.message)

                                            :
                                            null
                                    }}
                                />

                            </div>
                            <div className='flex items-center gap-4'>
                                <div className='mt-5'>
                                    <LocalPostOfficeRoundedIcon />
                                </div>
                                <TextField
                                    sx={{ width: 300 }}
                                    id="outlined-basic"
                                    label="Email"
                                    variant="standard"

                                    {...register('email')}
                                    error={errors?.email}
                                    helperText={errors.email ? `${(errors?.email?.message)}` : ''}
                                    onChange={(e) => { console.log(e.target.value) }}
                                />
                            </div>
                            <div className='flex items-center gap-3'>
                                <div className='mt-5'>
                                    <HttpsRoundedIcon />
                                </div>
                                <FormControl error={errors?.password} sx={{ m: 1, width: '25ch' }} variant="standard">
                                    <InputLabel htmlFor="standard-adornment-password">Password</InputLabel>
                                    <Input
                                        sx={{ width: 300 }}
                                        id="standard-adornment-password"
                                        {...register('password')}
                                        // error={errors?.password}
                                        // helperText={errors.password ? `${(errors?.password?.message)}` : ''} 
                                        onChange={(e) => { console.log(e.target.value) }}
                                        type={showPassword ? 'text' : 'password'}
                                        endAdornment={
                                            <InputAdornment position="end">
                                                <IconButton
                                                    aria-label={
                                                        showPassword ? 'hide the password' : 'display the password'
                                                    }
                                                    onClick={handleClickShowPassword}
                                                    onMouseDown={handleMouseDownPassword}
                                                    onMouseUp={handleMouseUpPassword}
                                                >
                                                    {showPassword ? <VisibilityOff /> : <Visibility />}
                                                </IconButton>
                                            </InputAdornment>
                                        }
                                    />
                                    <FormHelperText id="standard-weight-helper-text">
                                        {errors.password ? `${(errors?.password?.message)}` : ''}
                                    </FormHelperText>
                                </FormControl>
                            </div>

                            <Button type="submit" variant="contained" sx={
                                { padding: 1, width: 140 }
                            } >
                                Submit
                            </Button>
                        </Stack>
                    </form>
                </div>
                <div>
                    <img src={image} alt="" className='w-100 h-90' />
                    <span className='ml-18 hover:underline'>Have already an account ?<span className='invisible'>f</span>
                        <Link to='/login' className='hover:underline'>
                            Login
                        </Link> </span>
                </div>
            </div>

        </>

    )
}
export default SignUp;
