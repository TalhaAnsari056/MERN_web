import React from 'react';
import axios from 'axios';
import {toast } from 'react-toastify';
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
import login_img from './login_img.png'
import login_img2 from './login_img2.png'
import { Link, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from "yup";

 const Login = () => {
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

        const handleLogin = (data) => {
            //  axios.defaults.withCredentials = true ; set it globally for the sake to send cookie at every request
            console.log(data);
    
            toast.promise(
                   axios.post('http://localhost:5000/api/login', data,{ withCredentials: true }),
                {
                    pending: 'Logging In...',
                    success: {
                        render() {
                            reset();
                            navigate('/dashboard', { replace: true });
                            return "Login successful 👌";
                        }
                    },
                    error: {
                        render({ data }) {
                            return data?.response?.data?.message || 'Try Login again 🤯';
                        }
                    }
                },
            )
    
        }
    
    return (
        <>
            <div className=' w-210 h-130 flex justify-center items-center  border-0.9 ml-60 mt-6 rounded-lg shadow-[0_4px_10px_rgba(54,69,79,0.6)]'>
                  <div>
                    <img src={login_img2} alt="" className='w-80 h-105' />
                    <span className='ml-18 hover:underline'>Create an account <span className='invisible'>f</span>
                        <Link to='/signup' className='hover:underline'>
                            SignUp
                        </Link> </span>
                </div>
                <div className='flex  justify-center ml-20'>
                    <form onSubmit={handleSubmit(handleLogin)}>
                        <Stack spacing={5}>
                            <Typography variant='h4' >
                                <strong>
                                    👋 Welcome !
                                </strong>
                            </Typography>
                           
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
                                    onChange={(e) => {console.log(e.target.value)}}
                                />
                            </div>
                            <div className='flex items-center gap-3'>
                                <div className='mt-5'>
                                    <HttpsRoundedIcon />
                                </div>
                                <FormControl error={errors?.password}  sx={{ m: 1, width: '25ch' }} variant="standard">
                                    <InputLabel htmlFor="standard-adornment-password">Password</InputLabel>
                                    <Input
                                        sx={{ width: 300 }}
                                        id="standard-adornment-password"
                                        {...register('password')}
                                        // error={errors?.password}
                                        // helperText={errors.password ? `${(errors?.password?.message)}` : ''} 
                                        onChange={(e) => {console.log(e.target.value)}}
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
                                Login
                            </Button>
                        </Stack>
                    </form>
                </div>
                {/* <div>
                    <img src={login_img2} alt="" className='w-2500 h-105' />
                    <span className='ml-8 hover:underline'>Create an account <span className='invisible'>f</span>
                        <Link to='/signup' className='hover:underline'>
                            SignUp
                        </Link> </span>
                </div> */}
            </div>

        </>

    )
}
export default Login