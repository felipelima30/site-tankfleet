import {
  Smartphone,
  Clock3,
  Headset,
  Gauge,
  Lock
} from "lucide-react";

function Benefits() {

    const items=[

        {
            icon:<Gauge/>,
            title:"Fácil de usar",
            text:"Interface intuitiva e simples para o dia a dia."
        },

        {
            icon:<Smartphone/>,
            title:"Acesso de qualquer lugar",
            text:"Sistema 100% online e disponível em qualquer dispositivo."
        },

        {
            icon:<Lock/>,
            title:"Segurança de dados",
            text:"Informações protegidas com tecnologia moderna."
        },

        {
            icon:<Headset/>,
            title:"Suporte especializado",
            text:"Nossa equipe está pronta para ajudar sempre que precisar."
        },

        {
            icon:<Clock3/>,
            title:"Em constante evolução",
            text:"Novas funcionalidades e melhorias frequentes."
        }

    ];

    return(

        <section className="benefits">

            <span>POR QUE ESCOLHER O TANKFLEET?</span>

            <h2>

                Mais controle,
                menos desperdício,
                mais resultado.

            </h2>

            <div className="benefits-grid">

                {items.map((item)=>(

                    <div
                        className="benefit-card"
                        key={item.title}
                    >

                        <div className="benefit-icon">

                            {item.icon}

                        </div>

                        <h3>{item.title}</h3>

                        <p>{item.text}</p>

                    </div>

                ))}

            </div>

        </section>

    )

}

export default Benefits;