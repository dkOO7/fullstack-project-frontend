import React from "react";

function LoginView({ onShowRegister }) {
  return (
    <div className="bg-gray-800 p-8 rounded-lg shadow-lg max-w-sm mx-auto mt-16">
      <h2 className="text-2xl font-bold mb-6 text-center text-white ">Login</h2>
      <form id="login-form">
        <div className="mb-4">
          <label htmlFor="login-username" className="text-white block mb-2">
            Username
          </label>
          <input
            type="text"
            id="login-username"
            className="w-full px-3 py-2 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:border-blue-500"
            required
          />
        </div>
        <div className="mb-6">
          <label htmlFor="login-password" className="text-white block mb-2">
            Password
          </label>
          <input
            type="password"
            id="login-password"
            className="w-full px-3 py-2 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:border-blue-500"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Login
        </button>
      </form>
      <p className="text-center mt-4">
        Don't have an account?{" "}
        <a
          href="#"
          onClick={onShowRegister}
          className="text-blue-400 hover:underline"
        >
          Register here
        </a>
      </p>
    </div>
  );
}

export default LoginView;
