import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const supabase = createClient(
    "https://gdwntzxapnsdaqoswdbl.supabase.co",
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdkd250enhhcG5zZGFxb3N3ZGJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc0NDM0MzcsImV4cCI6MjA4MzAxOTQzN30.YH1E3lKDnzXylMv6h3NWs1fButcIl5FzdBsiR6DdZUA"
)

window.addEventListener("DOMContentLoaded", async () => {
  const { data } = await supabase.auth.getSession()
  
  if (!data.session) {
    window.location.href = "index.html"
  } else {
    loadProjects()
  }
})

async function loadProjects () {
    const { data: user } = await supabase.auth.getUser()

    const { data: projects, error } = await supabase
        .from("projects")
        .select("*")
        .eq("user_id", user.user.id)
        .order("created_at", { ascending: false })

    if (error) {
        console.error("Error loading projects:", error)
        return
    }  
    const list = document.getElementById("projectList")
    list.innerHTML = ""

    projects.forEach(p => {
        const li = document.createElement("li")
        li.className = "bg-white p-4 rounded-md shadow flex justify-between items-center"
        li.innerHTML = `
            <div>
                <span class = "font-semibold">${p.title}</span>
                <span class = "px-2 py-1 rounded text-sm ${
                    p.status === 'not-started' ? 'bg-yellow-200 text-yellow-800' :
                    p.status === 'in-progress' ? 'bg-blue-200 text-blue-800' :
                    'bg-green-200 text-green-800'
                }">${p.status}</span>
                <p class = "text-gray-600 text-sm mt-1">${p.description || ''}</p>
            </div>
            <div class = "flex gap-2">
                <button class = "editBtn bg-yellow-400 text-white px-2 py-1 rounded hover:bg-yellow-500" data-id="${p.id}">Edit</button>
                <button class = "deleteBtn bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600" data-id="${p.id}">Delete</button>
            </div>
        `
                list.appendChild(li)
    })
}

document.getElementById("projectList").addEventListener("click", async (e) => {
    if (e.target.classList.contains("editBtn")) {
        const projectId = e.target.dataset.id

        // Get current project data
        const { data: project } = await supabase
            .from("projects")
            .select("*")
            .eq("id", projectId)
            .single()

        if (!project) return alert("Project not found")

        // Show prompt dialogs (simple way)

        const newTitle = prompt("Edit Title:", project.title) || project.title
        const newStatus = prompt("Edit Status (not-started, in-progress, completed):", project.status) || project.status
        const newDescription = prompt("Edit Description:", project.description) || project.description

        // Update in Supabase
        const { error } = await supabase
            .from("projects")
            .update({
                title: newTitle,
                status: newStatus,
                description: newDescription
            })
            .eq("id", projectId)
        if (error) {
            alert("Error updating project: " + error.message)
        } else {
            alert("Project updated!")
            loadProjects()
        }
    
        // Handle Delete

        if (e.target.classList.contains("deleteBtn")) {
            const projectId = e.target.dataset.id
            const confirmDelete = confirm("Are you sure you want to delete this project?")
            if (!confirmDelete) return

            const { error } = await supabase
                .from("projects")
                .delete()
                .eq("id", projectId)
            if (error) {
                alert("Error deleting project: " + error.message)
            } else {
                alert("Project deleted!")
                loadProjects()
            }
        }
    }
})