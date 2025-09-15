import { useState, useRef } from 'react';
import { Button, Modal, Input } from 'antd';
import { useTodoService } from '../useToDoService';
import { useContext } from 'react';
import { todoContext } from '../contexts/TodoContext';

export function TodoEditModal({ todo })
{
    const { updateTodoText } = useTodoService();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const { dispatch } = useContext(todoContext);

    const newTextRef = useRef(todo.text);

    const showModal = () =>
    {
        setIsModalOpen(true);
        newTextRef.current = todo.text;
    };

    const handleOk = () =>
    {
        updateTodoText({ ...todo, text: newTextRef.current })
            .then(() =>
            {
                dispatch({ type: "UPDATE_TODO_TEXT", payload: { ...todo, text: newTextRef.current } });
                setIsModalOpen(false);
            })
            .catch((error) =>
            {
                console.error("Error updating todo:", error);
            });
    };

    const handleCancel = () =>
    {
        setIsModalOpen(false);
    };

    return (
        <>
            <Button type="primary" onClick={showModal} size="small">
                Edit
            </Button>
            <Modal
                title="Edit Todo"
                closable={{ 'aria-label': 'Custom Close Button' }}
                open={isModalOpen}
                onOk={handleOk}
                onCancel={handleCancel}
                
            >
                <Input
                    placeholder="Basic usage"
                    defaultValue={todo.text}
                    onChange={(e) => newTextRef.current = e.target.value}
                />
            </Modal>
        </>
    );
};