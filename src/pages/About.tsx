export default function About(){  //About сами так назвали export позволяет импортировать
    return(//указывает что возвращает jsx
        <div className="Container py-4">   // размер отступа (4)= 24 px 
            <h2>About</h2>  //Заголовок 2 уровня
            <p>Simple React shop using NestJS API</p>   //это просто текст


        </div>
    )
}