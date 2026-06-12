import React from 'react';
import ft1 from '../imagenes/btn1.png';
import ft2 from '../imagenes/btn2.png';
import ft3 from '../imagenes/btn3.png';
import ft4 from '../imagenes/btn4.png';
import ft5 from '../imagenes/btn5.png';
import ft6 from '../imagenes/btn6.png';
import ft7 from '../imagenes/inferior.png';
import ft8 from '../imagenes/logo.png';
import ft9 from '../imagenes/traje.avif';

const Pag = () => {
    const botones = [
        { src: ft1, alt: 'Boton decorativo calado' },
        { src: ft2, alt: 'Boton efecto piedra' },
        { src: ft3, alt: 'Boton cafe de poliester' },
        { src: ft4, alt: 'Boton metalico con escudo' },
        { src: ft5, alt: 'Hebilla rectangular' },
        { src: ft6, alt: 'Botones de poliester' },
    ];

    return (
        <div className="pagina-moda">
            <header className="moda-header">
                <div className="moda-header__logo">
                    <img src={ft8} alt="Fabrica de Botones La Moda" />
                </div>

                <nav className="moda-nav" aria-label="Navegacion principal">
                    <a href="#inicio">INICIO</a>
                    <a href="#moda">LA MODA</a>
                    <a href="#botones">BOTONES</a>
                    <a href="#moldeado">MOLDEADO</a>
                    <a href="#confeccion">CONFECCION</a>
                    <a href="#contacto">CONTACTO</a>
                </nav>
            </header>

            <main>
                <section
                    className="moda-hero"
                    id="inicio"
                    style={{ backgroundImage: `linear-gradient(rgba(2, 21, 34, 0.68), rgba(2, 21, 34, 0.68)), url(${ft9})` }}
                >
                    <div className="moda-hero__overlay">
                        <h1>
                            Fábrica de Botones La Moda es en la actualidad el fabricante líder de
                            botones de poliéster para la confección de prendas de vestir en Chile.
                        </h1>
                    </div>
                </section>

                <section className="botones" id="botones">
                    <div className="botones__grid">
                        {botones.map((boton) => (
                            <figure className="boton-card" key={boton.alt}>
                                <img src={boton.src} alt={boton.alt} />
                            </figure>
                        ))}
                    </div>
                </section>

                <section
                    className="experiencia"
                    id="moda"
                    style={{ backgroundImage: `linear-gradient(rgba(4, 49, 60, 0.78), rgba(4, 49, 60, 0.78)), url(${ft4})` }}
                >
                    <div className="experiencia__overlay">
                        <h2>
                            Contamos con más de 28 años de experiencia en el rubro, personal
                            altamente calificado y con la tecnología más actualizada para la
                            fabricación de diferentes tipos de diseño de botón.
                        </h2>
                    </div>
                </section>
            </main>

            <footer className="moda-footer" id="contacto">
                <img src={ft7} alt="" aria-hidden="true" />
                <address>
                    Colón 8111 La Cisterna<br />
                    Santiago, Chile<br />
                    (56-2) 25482971<br />
                    (56-2) 25486583<br />
                    (56-2) 25485982<br />
                    Email: ventas@botones.cl
                </address>
                <img src={ft7} alt="" aria-hidden="true" />
            </footer>
        </div>
    );
}

export default Pag;
