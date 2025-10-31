const initialState = {
    tasks: [] // Iniciar el objeto como un array vacio para que no tenga nada de informacion
};

const tasksReducer = (state = initialState, action) => {
    switch(action.type) {
        case "ADD_TASK":
            return {
                ...state,
                tasks: [...state.tasks, action.payload],
            }
        case "REMOVE_TASK":
            return {
                ...state,
                tasks: state.tasks.filter(task => task.id !== action.payload)
            }
        default:
            return state;
    }
}

export default tasksReducer;