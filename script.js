import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const supabase = createClient(
    "https://gdwntzxapnsdaqoswdbl.supabase.co",
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdkd250enhhcG5zZGFxb3N3ZGJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc0NDM0MzcsImV4cCI6MjA4MzAxOTQzN30.YH1E3lKDnzXylMv6h3NWs1fButcIl5FzdBsiR6DdZUA"
)

// AUTH

// Wait until DOM is loaded
window.addEventListener("DOMContentLoaded", () => {
  const signUpBtn = document.getElementById("signUpBtn")
  const signInBtn = document.getElementById("signInBtn")
  const logOutBtn = document.getElementById("logOutBtn")

  if (signUpBtn) signUpBtn.addEventListener("click", signUp)
  if (signInBtn) signInBtn.addEventListener("click", signIn)
  if (logOutBtn) logOutBtn.addEventListener("click", logOut)
})

async function signUp() {
  const email = document.getElementById("email").value
  const password = document.getElementById("password").value

  const { error } = await supabase.auth.signUp({ email, password })
  if (error) alert(error.message)
  else alert("Account created!")
}

async function signIn() {
  const email = document.getElementById("email").value
  const password = document.getElementById("password").value

  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) alert(error.message)
  else window.location.href = "dashboard.html"
}

async function logOut() {
    await supabase.auth.signOut()
    window.location.href = "index.html"
}

export async function checkAuth() {
    const { data } = await supabase.auth.getSession()
    if (!data.session) {
        window.location.href = "index.html"
    }
}