const cl = console.log;

const commentForm = document.getElementById('commentForm')
const name = document.getElementById('name')
const email = document.getElementById('email')
const postId = document.getElementById('postId')
const body = document.getElementById('body')
const addButton = document.getElementById('addButton')
const updaeButton = document.getElementById('updaeButton')
const commentContainer = document.getElementById('commentContainer')
const spinner = document.getElementById('spinner')

let BASE_URL = `https://jsonplaceholder.typicode.com`

let commentArr = [];

function snackbar(msg,icon){
    swal.fire({
        title : msg,
        icon : icon,
        timer : 2000,
    })
}


function tooltip(){
    $(function () {
        $('[data-toggle="tooltip"]').tooltip()
    })
}

let post_URL = `${BASE_URL}/comments`

function fetchComment(){
    spinner.classList.remove('d-none')

    fetch(post_URL, {
        method : "GET",
        body : null,
        headers : {
            "Content-Type" : "application/json",
            Auth : "TOKEN js"
        }
    })

    .then((res) => {
        if (res.ok) {
            return res.json()

        }else{
            throw new error(`Something went wrong ` , `error`)
        }
    })

    .then((data) => {
        creatCard(data)
    })

    .catch((err) => {
        snackbar(err, 'error')
    })

    .finally(() => {
        spinner.classList.add('d-none')
    })
}
fetchComment()


function creatCard(arr){
    let result = ''

    arr.forEach(ele => {
        result += `
            <div class="col-md-4 mt-4" id="${ele.id}">
                <div class="card h-100 text-center shadow border border-primary " data-toggle="tooltip" data-placement="top" title="${ele.email}" >
                    <div class="card-header">
                        <h6>${ele.email}</h6>
                    </div>
                    <div class="card-body">
                        <h6>${ele.name}</h6>
                        <h5>${ele.postId}</h5>
                        <p>${ele.body}</p>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        
                            <i role="button" class="fa-regular fa-pen-to-square fa-2x text-info" onclick="onEdit(this)"></i>
                        
                        <i role="button" class="fa-solid fa-trash-can fa-2x text-danger " onclick='onRemove(this)'></i>
                    </div>
                </div>
            </div>
        `
    });

    commentContainer.innerHTML = result;
    

}


function onSubmit(eve){
    eve.preventDefault();

    spinner.classList.remove('d-none')

    let newObj = {
        email : email.value,
        name : name.value,
        body : body.value,
        postId : postId.value,
    }

    fetch(post_URL, {
        method : "POST",
        body : JSON.stringify(newObj),
        headers : {
            "Content-Type" : "application/json",
            Auth : "TOKEN js",
        }
    })

    .then((res) => {
        if (res.ok) {
            return res.json();

        }else{
            throw new error(`Data not shoe` , `error`)
        }
    })

    .then((data) => {
        newObj.id = data.id
        createSingleCard(newObj)
        tooltip()
    })

    .catch((err) => {
        snackbar(err, " error")
    })

    .finally(() => {
        spinner.classList.add('d-none')
    })
}


function createSingleCard(newObj){
    let div = document.createElement("div")

    div.className = "col-md-4 mt-4"
    div.id = newObj.id;

    div.innerHTML = `
                <div class="card h-100 text-center shadow border border-primary" data-toggle="tooltip" data-placement="top" title="${newObj.email}">
                    <div class="card-header">
                        <h6>${newObj.email}</h6>
                    </div>

                    <div class="card-body">
                        <h6>${newObj.name}</h6>
                        <h5>${newObj.postId}</h5>
                        <p>${newObj.body}</p>
                    </div>

                    <div class="card-footer d-flex justify-content-between">
                        
                            <i role="button" class="fa-regular fa-pen-to-square fa-2x text-info" onclick='onEdit(this)'></i>
                        

                            <i role="button" class="fa-solid fa-trash fa-2x text-danger" onclick='onRemove(this)'></i>
                    </div>
                </div>
        `

        commentContainer.prepend(div)
       

        snackbar(`The New Comment with Id ${newObj.id} Is Added Successfully...` , `successs`)
}


function onEdit(ele){
    spinner.classList.remove('d-none');

    let edit_Id = ele.closest(".col-md-4").id;

    localStorage.setItem("editId" , edit_Id);
    let edit_URL = `${post_URL}/${edit_Id}`;

    fetch(edit_URL , {
        method : "GET",
        body : null,
        headers : {
            "Content-Type" : "application/json",
            Auth : "Token.js"
        },
    })

    .then((res) => {
        if (res.ok) {
            return res.json();

        }else{
            throw new error("Data Is Not Patched...!" , "error");
        }
    })

    .then((data) => {
        patchData(data);
        tooltip()
    })

    .catch((err) => {
        snackbar(err , "error");
    })

    .finally(() => {
        spinner.classList.add('d-none')
    })
}


function patchData(res){
    name.value = res.name;
    email.value = res.email;
    body.value = res.body;
    postId.value = res.postId;

    addButton.classList.add('d-none')
    updaeButton.classList.remove('d-none')

    commentForm.scrollIntoView({
        behavior : "smooth",
        block : "center",
    });
}


function updateCard() {
    spinner.classList.remove('d-none')
      let update_ID = localStorage.getItem('editId');

    let updateObj = {
        name : name.value,
        body : body.value,
        email : email.value,
        postId : postId.value,
        id : update_ID
    }

  
    let update_URL = `${post_URL}/${update_ID}`

    fetch(update_URL, {
        method : "PATCH" , 
        body : JSON.stringify(updateObj),
        headers : {
            "Content-Type" : "application/json",
            Auth : "TOKEN js"
        }
    })

    .then((res) => {
            if (!res.ok) {
                    throw new Error("Update failed...!")
            }
            return res.json();

        })
    .then((data) => {

        updateonUI(updateObj)
        // updateonUI(data)
       
    })

    .catch((err) => {
        snackbar(err , "error");
    })

    .finally(() => {
        spinner.classList.add('d-none')
    })
}


function updateonUI(updateObj){
    let update_Id = localStorage.getItem("editId");

    let div = document.getElementById(update_Id);
    div.innerHTML = `
                <div class="card h-100 text-center shadow border border-primary">
                    <div class="card-header">
                        <h6>${updateObj.email}</h6>
                    </div>
                    <div class="card-body">
                        <h6>${updateObj.name}</h6>
                        <h5>${updateObj.postId}</h5>
                        <p>${updateObj.body}</p>
                    </div>
                    <div class="card-footer d-flex justify-content-between">

                            <i role="button" class="fa-regular fa-pen-to-square fa-2x text-info" onclick="onEdit(this)"></i>

                        <i role="button" class="fa-solid fa-trash fa-2x text-danger"
                                onclick='onRemove(this)'></i>
                    </div>
                </div>
    `

    addButton.classList.remove('d-none')
    updaeButton.classList.add('d-none')
    
    commentForm.reset()

        snackbar(`The Comment with Id ${update_Id} Is Updated Successfully...!` , `success`)

        tooltip()
        

    snackbar(`The Comment with Id ${updateObj.id} Is Update Successfully...!` , `success`)

    commentForm.scrollIntoView({
        behavior : "smooth",
        block : "center",
    })
}


function onRemove(ele){
    spinner.classList.remove('d-none')

    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#00a2ff",
        cancelButtonColor: "rgb(255, 0, 0)",
        confirmButtonText: "Yes, delete it!",

    }).then((result) => {
        if(result.isConfirmed) {
            let remove_Id = ele.closest('.col-md-4').id;
            localStorage.setItem('removeId', remove_Id);

            let remove_URL = `${post_URL}/${remove_Id}`;

            fetch(remove_URL, {
                method : "DELETE" ,
                body : null ,
                headers : {
                    "Content-Type" : "application/json",
                    Auth : "TOKEN js"
                },
            })

            .then((res) => {
                if (res.ok) {
                    return res.json();

                }else{
                    throw new Error(`Something Went Wrong` , `error`)
                }
            })

            .then((data) => {
                let remove_Id = localStorage.getItem("removeId");

                document.getElementById(remove_Id).remove();

                snackbar(`The Comment With Remove Id ${remove_Id} successfully...! ` , `success`);
            })

            .catch((err) => {
                snackbar(err , "error")
            })

            .finally(() => {
                spinner.classList.add('d-none')
            });

        }else{
            spinner.classList.add('d-none')
        }
    });
}

commentForm.addEventListener("submit" , onSubmit)
updaeButton.addEventListener("click" ,updateCard)


   

