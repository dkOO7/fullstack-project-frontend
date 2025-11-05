import React from "react";

function RegisterView({ onShowLogin }) {
  return (
    <div className="bg-gray-800 p-8 rounded-lg shadow-lg max-w-sm mx-auto mt-16">
      <h2 className="text-2xl font-bold mb-6 text-center text-white">Register</h2>
      <form id="register-form">
        <div className="mb-4">
          <label htmlFor="register-username" className="block mb-2 text-white">
            Username
          </label>
          <input
            type="text"
            id="register-username"
            className="w-full px-3 py-2 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:border-blue-500"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="register-email" className="block mb-2 text-white">
            Email
          </label>
          <input
            type="email"
            id="register-email"
            className="w-full px-3 py-2 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:border-blue-500"
            required
          />
        </div>
        <div className="mb-6">
          <label htmlFor="register-password" className="block mb-2 text-white">
            Password
          </label>
          <input
            type="password"
            id="register-password"
            className="w-full px-3 py-2 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:border-blue-500"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
        >
          Create Account
        </button>
      </form>
      <p className="text-center mt-4">
        Already have an account?{" "}
        <a
          href="#"
          onClick={onShowLogin}
          className="text-blue-400 hover:underline"
        >
          Login here
        </a>
      </p>
    </div>
  );
}

export default RegisterView;
