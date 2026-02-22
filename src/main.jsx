import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Home.jsx'
import About from './About.jsx'
import Contact from './Contact.jsx'
import Users from './Users.jsx'
import Details from './Details.jsx'
import Posts from './Posts.jsx'
import Post from './Post.jsx'
import PostDetails from './PostDetails.jsx'
import Albums from './Albums.jsx'
import Album from './Album.jsx'
import AlbumDetails from './AlbumDetails.jsx'
import Todods from './Todods.jsx'
import TodoDetails from './TodoDetails.jsx'
import Error from './Error.jsx'

const route = createBrowserRouter([
  {path: '/', element: <Home></Home>,
    errorElement:<Error></Error>,
    children:[
      {
        path:'/about',
        element:<About></About>
      },
      {
        path:'/contact',
        element:<Contact></Contact>
      },
      {
        path:'/users',
        loader: ()=> fetch('https://jsonplaceholder.typicode.com/users'),
        element:<Users></Users>
      },
      {
        path:'/user/:userId',
        loader:({params})=> fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
        element:<Details></Details>
      },
      {
        path:'/posts',
        loader: ()=> fetch('https://jsonplaceholder.typicode.com/posts'),
        element:<Posts></Posts>
      },
      {
        path:'/post/:postId',
        loader: ({params})=>fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
        element:<PostDetails></PostDetails>
      },
      {
        path:'/albums',
        loader:()=> fetch('https://jsonplaceholder.typicode.com/albums'),
        element:<Albums></Albums>
      },
      {
        path:'/album/:albumId',
        loader: ({params})=> fetch(`https://jsonplaceholder.typicode.com/albums/${params.albumId}`),
        element:<AlbumDetails></AlbumDetails>
      },
      {
        path:'/todos',
        loader: ()=> fetch('https://jsonplaceholder.typicode.com/todos'),
        element:<Todods></Todods>
      },
      {
        path:'/todo/:todoId',
        loader: ({params})=> fetch(`https://jsonplaceholder.typicode.com/todos/${params.todoId}`),
        element:<TodoDetails></TodoDetails>
      }
    ]
    
  },
  
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={route}></RouterProvider>
  </StrictMode>,
)
