import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";

export default function Register() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm({ mode: "onChange" });
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");

  const contra = watch("contrasena");

  const onSubmited = async (data) => {
    console.log("Datos del formulario:", data);
    try {
      const respuesta = await axios.post("http://localhost/loginApi/register", {
        nombre: data.nombre,
        correo: data.correo,
        contrasena: data.contrasena
      });

      const nombre = respuesta.data.nombre || data.nombre;

      // ✅ Guardar en localStorage
      localStorage.setItem("usuario", nombre);

      alert(respuesta.data.message || "Registro exitoso");
      navigate("/Dashboard");
    } catch (error) {
      console.error("Error en el registro:", error);
      const mensaje = error.response?.data?.message || "Error de conexión con el servidor";
      setErrorMessage("No se pudo registrar: " + mensaje);
    }
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-sm-8">
          <h1 className="text-center text-primary my-4">Formulario de Registro</h1>
        </div>
        <div className="col-sm-8">
          <form onSubmit={handleSubmit(onSubmited)} className="bg-success p-3 rounded-5 text-white">
            <div className="mb-3">
              <label className="form-label">Nombre de usuario</label>
              <input type="text" {...register("nombre", { required: true })} className="form-control" />
              {errors.nombre && <p className="text-danger">Debes escribir un nombre de usuario</p>}
            </div>
            <div className="mb-3">
              <label className="form-label">Correo electrónico</label>
              <input type="email" {...register("correo", { required: true })} className="form-control" />
              {errors.correo && <p className="text-danger">Debes escribir un correo</p>}
            </div>
            <div className="mb-3">
              <label className="form-label">Contraseña</label>
              <input type="password" {...register("contrasena", { required: true })} className="form-control" />
              {errors.contrasena && <p className="text-danger">La contraseña es obligatoria</p>}
            </div>
            <div className="mb-3">
              <label className="form-label">Confirmar contraseña</label>
              <input
                type="password"
                {...register("confirmar_contrasena", {
                  required: "Por favor confirma la contraseña",
                  validate: (value) => value === contra || "Las contraseñas no coinciden"
                })}
                className="form-control"
              />
              {errors.confirmar_contrasena && <p className="text-danger">{errors.confirmar_contrasena.message}</p>}
            </div>
            {errorMessage && <p className="text-danger">{errorMessage}</p>}
            <button type="submit" className="btn btn-primary">Registrarse</button>
          </form>
        </div>
      </div>
    </div>
  );
}
