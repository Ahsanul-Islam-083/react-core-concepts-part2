export default function Post({post}){
    // const 
    return(
        <div className="card">
            <h5>Title:  {post.title}</h5>
            <p>Description: {post.body}</p>
        </div>
    )
}