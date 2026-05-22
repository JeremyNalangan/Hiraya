function showSuccess(){

    
    let inputs = document.querySelectorAll(".booking-form input");
    let isEmpty = false;

    
    inputs.forEach(input => {

        if(input.value.trim() === ""){
            isEmpty = true;
        }

    });

    
    if(isEmpty){

        Swal.fire({
            icon: 'error',
            title: 'Please Fill Up the Form Completely',
            text: 'All fields are required.',
            confirmButtonColor: '#e74c3c',
            background: '#ffffff',
            color: '#333'
        });

        return;
    }

    
    Swal.fire({
        icon: 'success',
        title: 'Booking Successful!',
        text: 'See you at Hiraya Hotel!',
        confirmButtonColor: '#00b894',
        background: '#ffffff',
        color: '#333'
    }).then(() => {

        
        window.location.href = "index.html";

    });

}
