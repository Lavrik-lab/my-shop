import { FormEvent, useState } from 'react' //use управление компанентами
import {Alert, Button, Form} from 'react-bootstrap'

export  default function Contact(){
    const[name,setName] = useState('')
    const[email, setEmail] = useState('')  //состояние 
    const[message, setMessage] =useState('')// хранит сообщение пользователя
    const[submitted,setSubmitted] = useState(false) //было ли отправлено сообщение 


    const onSubmit = (e: FormEvent) => { //параметры событий е (имеет опред.форму)
        e.preventDefault()// останавливает перезагрузку  при отправки формы
        if(name|| !email) return //  ! это нет
        setSubmitted(true)// устанавливаем статус над tru
    }
    return(
        <div className="Container py-4">
        <h2>Contact</h2>
        {submitted && <Alert variant ="success">Nanks,we'll get back to you!</Alert>}//& это и, submitted && уведамление о успехе
        <Form onSubmit={onSubmit}>// группа полей форм
            <Form.Group className ="mb-3">
             <Form.Label>name</Form.Label>
             <Form.Control value ={name} onChange ={e => setName(e.target.value)} required/>
            </Form.Group>

             <Form.Group className ="mb-3">
             <Form.Label>Email</Form.Label>
             <Form.Control type="email" value ={email} onChange ={e => setEmail(e.target.value)} required/>
             </Form.Group>

               <Form.Group className ="mb-3">
               <Form.Label>Message</Form.Label>
               <Form.Control as="textarea" rows={4} value ={message} onChange ={e => setMessage(e.target.value)} required/>
            </Form.Group>
            <Button type="submit">Send</Button>
            </Form>
            
        </div>
    )
}
