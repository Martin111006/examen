document.getElementById("formulariodelaslomecan").addEventListener("submit", function(e){
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const email = document.getElementById("email").value;
    const edad = document.getElementById("edad").value;
    const pais = document.getElementById("pais").value;

    localStorage.setItem("nombreUsuario", nombre);

    document.getElementById("mensaje").textContent = `Te voy a besar por registrarte!!!!!, ${nombre}!!`;

      
    this.reset();
    });

    window.addEventListener("load", function(){
    const nombreGuardado = localStorage.getItem("nombreUsuario",nombreGuardado);
        if(nombreGuardado){
        document.getElementById("mensajeGuardado").textContent = `Te voy a besar otra vez!!!!!!!!!, ${nombreGuardado}!`;
        }
    });