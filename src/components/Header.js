import React from "react";

function Header()
{       
    const miNombre    = "eduardo vidal";
    const miTitulo    = "desarrollador";
    const miFoto      = "https://as1.ftcdn.net/jpg/04/56/58/14/1000_F_456581427_5XpGqNqCwLAGwaFFvxVGvnW2teOfJ0ZL.jpg";
    const miUbicacion = "entre tongoy y los vilos";

    return(
        <header className = "bg-primary text-while py-5">
            <div className = "container">
                <div className = "row aligin-items-center">
                    {/*Foto Perfil*/}
                    <div className = "col-md-3 text-center-3 mb-md-0">
                        <img
                        src={miFoto}
                        alt = {`foto de ${miNombre}`}
                        className = "rounded-circle img-fluid border border-whote border-3"
                        style = {{maxWidth: '150px'}}
                        />    
                    </div>
                </div>
                <div className = "col-md-9">
                        <h1 className = "display-4 fw-bold mb-2">
                            {miNombre}
                        </h1>
                        <h2 className = "h3 mb-3">
                            
                            {miTitulo}
                        </h2>
                        <p className="mb-0">
                            {miUbicacion}
                        </p>
                </div>              
            </div>    
        </header>
    )
}
export default Header;