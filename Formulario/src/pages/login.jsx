import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login({ onLogin }) {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const [errorMessage, setErrorMessage] = useState('');

    const onSubmited = async (data) => {
        console.log("Datos del formulario:", data);
        try {
            const respuesta = await axios.post("http://localhost/loginApi/login", data);
            const nombre = respuesta.data.nombre;

            localStorage.setItem("usuario", nombre);

            if (onLogin) onLogin(nombre);

            navigate("/Dashboard");
        } catch (error) {
            console.error("Error de login:", error);
            const mensaje = error.response?.data?.message || "Error de conexión con el servidor";
            setErrorMessage("Usuario o contraseña incorrecta: " + mensaje);
        }
    };

    return (
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-sm-8">
                    <h1 className="text-center text-primary my-4">Formulario de ingreso</h1>
                </div>
                <div className="col-sm-8">
                    <form onSubmit={handleSubmit(onSubmited)} className="bg-primary bg-opacity-75 p-3 rounded-5">
                        <div className="mb-3">
                            <label className="form-label text-white">Correo electrónico</label>
                            <input
                                type="email"
                                {...register("correo", { required: true })}
                                className="form-control border border-info"
                                style={{ backgroundColor: "#e3f2fd" }}
                            />
                            {errors.correo && <p className="text-danger">Debes escribir un correo</p>}
                        </div>
                        <div className="mb-3">
                            <label className="form-label text-white">Contraseña</label>
                            <input
                                type="password"
                                {...register("contrasena", { required: true })}
                                className="form-control border border-info"
                                style={{ backgroundColor: "#e3f2fd" }}
                            />
                            {errors.contrasena && <p className="text-danger">La contraseña es obligatoria</p>}
                        </div>
                        <div className="mb-3 form-check">
                            <input type="checkbox" className="form-check-input" />
                            <label className="form-check-label text-white">Recordarme</label>
                        </div>
                        {errorMessage && <p className="text-danger">{errorMessage}</p>}
                        <button type="submit" className="btn btn-info text-white">Ingresar</button>
                    </form>
                </div>
            </div>
        </div>
    );
}
