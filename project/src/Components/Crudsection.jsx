import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import ImageList from "@mui/material/ImageList";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import axios from "axios";
import { useEffect, useRef, useState } from "react";

const base_url = 'https://to-dos-api.softclub.tj/api'
const IMAGE_URL = "https://to-dos-api.softclub.tj";

export default function CrudSections() {
    const [user, setUser] = useState([]);
    const [open, setOpen] = useState(false)
    const [openEdit, setOpenEdit] = useState(false)
    const [selected, setSelected] = useState(null)
    const [images, setImages] = useState([])
    const [openImage, setOpenImage] = useState(false)

    const ref = useRef()

    async function getUsers() {
        try {
            let { data } = await axios.get(`${base_url}/to-dos`);
            setUser(data.data);
        } catch (error) {
            console.error(error);
        }
    }

    async function deleteUser(id) {
        try {
            await axios.delete(`${base_url}/to-dos?id=${id}`);
            getUsers();
        } catch (error) {
            console.error(error);
        }
    }

    async function postTodo(e) {
        e.preventDefault()
        let formData = new FormData()
        formData.append('Images', e.target.images.files[0])
        formData.append('Name', e.target.name.value)
        formData.append('Description', e.target.description.value)
        try {
            await axios.post(`${base_url}/to-dos`, formData)
            getUsers()
            setOpen(false)
            e.target.reset()
        } catch (error) {
            console.error(error)
        }
    }

    function handleOpenEdit(item) {
        setOpenEdit(true)
        setSelected(item)
    }
    async function putTodo(e) {
        e.preventDefault()
        let todo = {
            id: selected.id,
            name: e.target.name.value,
            description: e.target.description.value
        }
        try {
            await axios.put(`${base_url}/to-dos`, todo)
            getUsers()
            setOpenEdit(false)
        } catch (error) {
            console.error(error);
        }
    }

    async function postImage(e) {
        let formData = new FormData()
        formData.append('Images', e.target.files[0])
        try {
            await axios.post(`${base_url}/to-dos/${images.id}/images`, formData)
            getTodos()
            setImages(null)
            setOpenImage(false)
        } catch (error) {

        }
    }

    useEffect(() => {
        getUsers();
    }, []);

    return (
        <>
            <Button onClick={() => setOpen(true)} sx={{ width: "120px", height: "30px", marginTop: '25px', borderRadius: "15px", backgroundColor: "#CE7D63", color: "#000" }}>Add</Button>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "space-between", width: "100%", height: "auto", border: "1px solid #1F1F1F", borderRadius: "24px", padding: "10px", marginTop: "20px" }}>
                {Array.isArray(user) && user.map((el) => {
                    return (
                        <Box key={el.id} sx={{ width: "25%", height: "400px", backgroundColor: "#121313ff", borderRadius: "24px", padding: "20px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                            {el.images && el.images.length > 0 ? (
                                <div style={{ width: "100%", height: "150px", overflow: "hidden", borderRadius: "12px" }}>
                                    <img
                                        src={`${IMAGE_URL}/images/${el.images[0].imageName}`}
                                        alt={el.name}
                                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                    />
                                </div>
                            ) : (
                                <p style={{ color: "#fff", textAlign: "center" }}>Нет фото</p>
                            )}
                            <ImageList images={el.images} setOpenImage={setOpenImage} setImages={() => setImages(el)} />

                            <Typography sx={{ color: "#fff", textAlign: "center", marginTop: "10px" }}>{el.name}</Typography>
                            <Typography sx={{ color: "#fff", textAlign: "center", marginTop: "10px" }}>{el.description}</Typography>
                            <Box sx={{ display: "flex", gap: "10px", justifyContent: "center", }}>
                                <Button onClick={() => deleteUser(el.id)} sx={{ width: "70px", height: "30px", borderRadius: "15px", backgroundColor: "#CE7D63", color: "#000", fontSize: "12px" }}>Delete</Button>
                                <Button onClick={() => handleOpenEdit(el)} sx={{ width: "70px", height: "30px", borderRadius: "15px", backgroundColor: "#CE7D63", color: "#000", fontSize: "12px" }}>Edit</Button>
                            </Box>
                        </Box>
                    );
                })}
            </Box>
            <Dialog open={open}>
                <DialogTitle>Add Todo User</DialogTitle>
                <DialogContent>
                    <form onSubmit={postTodo}>
                        <input type="file" className="border" name="images" /><br />
                        <input type="text" className="border" name="name" /><br />
                        <input type="text" className="border" name="description" /><br />
                        <Button type="submit"> Save</Button>
                    </form>
                </DialogContent>
            </Dialog>
            {
                openEdit && (
                    <Dialog open={openEdit}>
                        <DialogTitle>Edit Todo User</DialogTitle>
                        <DialogContent>
                            <form onSubmit={putTodo}>
                                <input defaultValue={selected.name} type="text" className="border" name="name" /><br />
                                <input defaultValue={selected.description} type="text" className="border" name="description" /><br />
                                <Button type="submit"> Save</Button>
                            </form>
                        </DialogContent>
                    </Dialog>
                )
            }
            {
                openImage && (
                    <Dialog open={openImage} onClose={() => setOpenImage(false)}>
                        <DialogTitle>Add Image</DialogTitle>
                        <DialogContent>
                            {
                                images?.images?.map((image) => (
                                    <Card key={image.id}>
                                        <CardMedia sx={{
                                            width: '100px',
                                            height: '100px'
                                        }} image={`${image_url}/${image?.imageName}`} />
                                    </Card>
                                ))
                            }
                            <IconButton onClick={() => ref.current.click()}>
                                <PlusCircle />
                            </IconButton>
                            <input type="file" onChange={(e) => postImage(e)} ref={ref} className="hidden" name="images" />
                        </DialogContent>
                    </Dialog>
                )
            }
        </>
    );
}