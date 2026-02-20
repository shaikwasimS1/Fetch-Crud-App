const apiURL="https://6998816fd66520f95f17c29a.mockapi.io/users"
let editID=null
let allPost=[]




//Show Alert

// function showAlert(message,className){
//     const divElement=document.createElement("div")
//     divElement.className=`alert${className} fixed-top text-center`
//     divElement.innerText=message
//     document.querySelector("")
// }


//Add Post

document.querySelector(".addButton").addEventListener("click",handleData)


//get Data
document.addEventListener("DOMContentLoaded",fetchData)

async function fetchData(){
    try{
        const response=await fetch(apiURL);

      allPost=await response.json()

        rendeData()
        
    }catch(err){
        return alert("Somthing wrong")
    }
}




async function handleData(){
        const inputData=document.querySelector("#inputdata").value.trim()
        console.log(inputData);

        if(inputData==""){
            alert("Please Fill the Field")
        }

        const method= editID ?"PUT" : "POST"

        const url=editID ? `${apiURL}/${editID}`:apiURL

        const payLoad={
            name:inputData
        }

        try{
            await fetch(url,{
                method:method,
                headers:{"Content-Type":"application/json"},
                body:JSON.stringify(payLoad)
            })
            fetchData()
            resetForm()
        }catch(err){
            console.log(err);
            
        }
      
} 

//Step-Delet step-4

async function deletData(id){
    try{
        await fetch(`${apiURL}/${id}`,{method:"DELETE"})
        console.log("Post Delete");
        fetchData()
        
    }catch(err){
        console.log("or");
        
    }
    
}

async function editData(id,name){
    document.querySelector("#inputdata").value=name
    editID=id

    document.querySelector(".addButton").innerText="Update Post"
}


function rendeData(){

    const dataList=document.querySelector("#dataList")
    // dataList.classList="list-group list-group-flush"

    dataList.innerHTML=""

    

    allPost.forEach((post)=>{
        
        const listItem=document.createElement("li")
        listItem.innerHTML=`${post.name}`
        listItem.classList="d-flex justify-content-between align-items-center list-group-item my-4"

        const div=document.createElement("div")
       
        
        
        const editButton=document.createElement("button")
        editButton.innerText="Edit"
        editButton.classList="btn btn-warning mx-2 my-2"

        editButton.addEventListener("click",()=>editData(post.id,post.name))

        const deletButton=document.createElement("button")
        deletButton.innerText="Delete"
        deletButton.classList="btn btn-danger mx-2  my-2 "

        deletButton.addEventListener("click",()=>deletData(post.id))

        div.append(editButton,deletButton)
        listItem.appendChild(div)
        dataList.appendChild(listItem)

    })


}
// Step-5

function resetForm(){
    editID=null
    document.querySelector("#inputdata").value=""
    document.querySelector(".addButton").innerText="Add Post"

}