

export default function Friend({friend}){
    const {name, username, email, phone, website,} = friend
 
    return(
        <div className='cards'>
            <h4>Name: {name}</h4>
            <p>User Name: {username}</p>
            <h4>Email: {email}</h4>
            <p>Phone: {phone}</p>
            {/* <p>Company: {company}</p> */}
            <p>Website: {website}</p>
            {/* <address>Address: {}</address> */}
            

        </div>
    )
}