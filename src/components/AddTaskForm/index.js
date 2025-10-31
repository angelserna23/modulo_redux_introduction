import React, { useState } from 'react';
import { FormContainer, Input, Button } from './styles';
import { useDispatch } from 'react-redux';
import { addTask } from '../../actions';

const AddTaskForm = () => {
    const [formTask, setFormTask] = useState('')
    const dispatch = useDispatch();

    const handleTaskChange = e => {
        setFormTask(e.target.value)
    }

    const handleSubmit = e => {
        e.preventDefault();
        if(formTask.trim() === '') return;
        dispatch(addTask(formTask)) //Va enviar las funciones o los reducers al store
        setFormTask('');
    }

    return(
        <FormContainer>
            <form onSubmit={handleSubmit}>
                <Input 
                    type="text" 
                    placeholder="Ingresa una tarea" 
                    onChange={handleTaskChange} 
                    value={formTask}
                />
                <Button type="submit">Agregar Tarea</Button>
            </form>
        </FormContainer>
    )
}

export default AddTaskForm;