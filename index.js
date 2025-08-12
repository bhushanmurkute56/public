import express from "express";

const app = express();
app.use(express.json());

const TODO_ITEMS = [
    {
        id: 1,
        todoItem: "Walk the dog",
        priority: "Medium",
        emoji: "🐶",
        isDone: false,
        createdAt: new Date().toISOString(),
    },
    {
        id: 2,
        todoItem: "Play Cricket",
        priority: "High",
        emoji: "🏏",
        isDone: false,
        createdAt: new Date().toISOString(),
    }
];

app.get("/todos", (req, res) => {
    res.json({
        success: true,
        data: TODO_ITEMS,
        message: "To do items fetched successfully"
    });
});

app.post("/todos", (req, res) => {
    const { todoItem, priority, emoji } = req.body;

    const todoObj = {
        id: TODO_ITEMS[TODO_ITEMS.length - 1].id + 1,
        todoItem: todoItem,
        priority: priority,
        emoji: emoji,
        isDone: false,
        createdAt: new Date().toISOString(),
    };

    TODO_ITEMS.push(todoObj);

    res.json(
        {
            success: true,
            data: todoObj,
            message: "To Do Items Added Successfully"
        }
    )
})

app.get("/todos/search", (req, res) => {
    const {item, priority} = req.query;

    const filtureditems = TODO_ITEMS.filter((itemObj) => {
        if(itemObj.todoItem.toLowerCase().includes(item) && itemObj.priority.toLowerCase() == priority.toLowerCase()){
            return true;
        }
        else false;
    })
    res.json(
        {
            success: true,
            data : filtureditems,
            message : "To-do items fetched successfully",
        }
    );
});

app.get("/todos/:id", (req, res) => {
    const { id } = req.params;

    const todoItem = TODO_ITEMS.find((item) => {
        if (item.id == id)
            return item;
    });

    if (todoItem) {
        res.json(
            {
                success: true,
                data: todoItem,
                message: "Todo Item fetched successfully",
            });
    }
    else {
        res.json(
            {
                success: false,
                message: "Todo Item not found",
            }
        )
    }
}
)

app.delete("/todos/:id", (req, res) => {
    const { id } = req.params;
    const index = TODO_ITEMS.findIndex((item) => item.id == id);

    if (index === -1) {
        res.json({
            success: false,
            message: "To do item not found",
        })
    }
    else {
        TODO_ITEMS.splice(index, 1);
        res.json(
            {
                success: true,
                message: "To do item deleted successfully",
            }
        )
    }
})

app.patch("/todos/:id/status", (req,res) => {
    const {id} = req.params;

    const index = TODO_ITEMS.findIndex((item) => item.id == id);

    const { isDone } = req.body;

    if(index == -1) {
        res.json(
            {
                success : false,
                message : "To-do items not found",
            }
        );
    }
    else {
        TODO_ITEMS[index].isDone = isDone;

        res.json(
            {
                success : true,
                data : TODO_ITEMS[index],
                message : "To do item status updated successfully",
            }
        )
    }
})

app.put("/todos/:id", (req, res) => {
    const {id} = req.params;
    const index = TODO_ITEMS.findIndex((item) => item.id == id);

     if (index === -1) {
        return res.json({
            success: false,
            message: "To do item not found",
        })
    }

    const {todoItem, priority, emoji, isDone} = req.body;

    const newObj = {
        todoItem,
        priority,
        isDone,
        emoji,
        id : TODO_ITEMS[index].id,
        createdAt : TODO_ITEMS[index].createdAt,
    }

    TODO_ITEMS[index] = newObj;

    res.json(
        {
            success : true,
            data : newObj,
            message : "Todo item updated successfully",
        }
    )
})

app.listen(8080, () => {
    console.log("Server is running on port 8080");
});