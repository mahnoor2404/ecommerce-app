import React from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { auth, db } from "../../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, Timestamp } from "firebase/firestore";
import toast from "react-hot-toast";
import { validateName, validateEmail, validatePassword, validatePhone } from "../../utils/validation";
import SignupUI from "./SignupUI";

const Signup = () => {
  const navigate = useNavigate();

  const { register, handleSubmit, watch, formState: { errors, isSubmitting }, reset } = useForm({
    mode: "onChange",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
  });

  const password = watch("password");

  const onSubmit = async (data) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone || "",
        role: "customer",
        status: "active",
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      });

      toast.success("Account created successfully!");
      reset();
      navigate("/signin");
    } catch (error) {
      console.error("Signup error:", error);
      if (error.code === "auth/email-already-in-use") {
        toast.error("Email already in use. Please sign in.");
      } else if (error.code === "auth/invalid-email") {
        toast.error("Invalid email address.");
      } else if (error.code === "auth/weak-password") {
        toast.error("Password is too weak. Please use a stronger password.");
      } else {
        toast.error("Failed to create account. Please try again.");
      }
    }
  };

  // Prepare props for UI component
  const uiProps = {
    register,
    handleSubmit: (e) => handleSubmit(onSubmit)(e),
    watch,
    errors,
    isSubmitting,
    navigate
  };

  return <SignupUI {...uiProps} />;
};

export default Signup;