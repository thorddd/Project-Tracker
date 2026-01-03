import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const supabase = createClient(
    "https://gdwntzxapnsdaqoswdbl.supabase.co",
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdkd250enhhcG5zZGFxb3N3ZGJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc0NDM0MzcsImV4cCI6MjA4MzAxOTQzN30.YH1E3lKDnzXylMv6h3NWs1fButcIl5FzdBsiR6DdZUA"
)

window.addEventListener("DOMContentLoaded", async () => {
    const { data } = await supabase.auth.getSession()
    if (!data.session) window.location.href = "index.html"

    // Handle Form Submission
    const saveBtn = document.getElementById("saveProjectBtn")
    saveBtn.addEventListener("click", async () => {
        const { data:user } = await supabase.auth.getUser()
        const title = document.getElementById("title").value
        const status = document.getElementById("status").value
        const description = document.getElementById("description").value

        const { error  } = await supabase.from("projects").insert({
            user_id: user.user.id,
            title,
            status,
            description
        })

        if (error) alert(error.message)
        else window.location.href = "dashboard.html"
    })
})