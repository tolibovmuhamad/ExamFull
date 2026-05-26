import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import img from "../../assets/Button (2).png";
import img2 from "../../assets/image copy 2.png";
import img3 from "../../assets/Container (2).png"


export default function Section3() {
    return (
        <>
            <Box sx={{ width: "100%", height: "auto", border: "1px solid #1F1F1F", padding: "15px", marginTop: "20px", borderRadius: "24px" }}>
                <Box sx={{ width: "100%", height: "156px", backgroundColor: "#1A1A1A", display: "flex", alignItems: "center", paddingLeft: "15px", borderRadius: "24px" }}>
                    <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "40px" }, fontWeight: "600" }}>Our Services</Typography>
                </Box>
                <Box sx={{ width: "100%", height: "auto", marginTop: "20px", display: "flex", flexDirection: { xs: "column", lg: "row" }, justifyContent: "space-between", gap: { xs: "20px" }, flexWrap: "wrap" }}>
                    <Box sx={{ width: {xs:"100%", lg: "48%"}, height: "350px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "40px" }}>
                        <Box sx={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Box sx={{display: "flex", alignItems: "center", gap: '10px'}}>
                                <Box><img src={img2} alt="" /></Box>
                                <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "30px" }, fontWeight: "600" }}>Web Design</Typography>
                            </Box>
                            <Box sx={{display: "flex", alignItems: "center", gap: '10px'}}>
                                <Box><img src={img} alt="" /></Box>
                                <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "20px" }, fontWeight: "500" }}>Book A Call</Typography>
                            </Box>
                        </Box>
                        <Box sx={{marginTop: "20px"}}>
                            <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "15px", lg: "18px" }, fontWeight: "400" }}>Our Web Design service is all about creating visually stunning and user-friendly websites that leave a lasting.</Typography>
                        </Box>
                        <Box sx={{marginTop: "20px", display : "flex", justifyContent: "end"}}>
                            <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "15px", lg: "30px" }, fontWeight: "500" }}>Starts From $1,500</Typography>
                        </Box>
                    </Box>
                    <Box sx={{ width: {xs:"100%", lg: "48%"}, height: "350px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "40px" }}>
                        <Box sx={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Box sx={{display: "flex", alignItems: "center", gap: '10px'}}>
                                <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "30px" }, fontWeight: "600" }}>Web Design</Typography>
                            </Box>
                            <Box sx={{display: "flex", alignItems: "center", gap: '10px'}}>
                                <Box><img src={img} alt="" /></Box>
                                <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "20px" }, fontWeight: "500" }}>Book A Call</Typography>
                            </Box>
                        </Box>
                        <Box sx={{display : "flex", gap: "10px", marginTop: "20px"}}>
                            <Box><img src={img3} alt="" /></Box>
                            <Box><img src={img3} alt="" /></Box>
                        </Box>
                    </Box>
                    <Box sx={{ width: {xs:"100%", lg: "48%"}, height: "350px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "40px" }}>
                        <Box sx={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Box sx={{display: "flex", alignItems: "center", gap: '10px'}}>
                                <Box><img src={img2} alt="" /></Box>
                                <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "30px" }, fontWeight: "600" }}>Web Design</Typography>
                            </Box>
                            <Box sx={{display: "flex", alignItems: "center", gap: '10px'}}>
                                <Box><img src={img} alt="" /></Box>
                                <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "20px" }, fontWeight: "500" }}>Book A Call</Typography>
                            </Box>
                        </Box>
                        <Box sx={{marginTop: "20px"}}>
                            <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "15px", lg: "18px" }, fontWeight: "400" }}>Our Web Design service is all about creating visually stunning and user-friendly websites that leave a lasting.</Typography>
                        </Box>
                        <Box sx={{marginTop: "20px", display : "flex", justifyContent: "end"}}>
                            <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "15px", lg: "30px" }, fontWeight: "500" }}>Starts From $1,500</Typography>
                        </Box>
                    </Box>
                    <Box sx={{ width: {xs:"100%", lg: "48%"}, height: "350px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "40px" }}>
                        <Box sx={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Box sx={{display: "flex", alignItems: "center", gap: '10px'}}>
                                <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "30px" }, fontWeight: "600" }}>Web Design</Typography>
                            </Box>
                            <Box sx={{display: "flex", alignItems: "center", gap: '10px'}}>
                                <Box><img src={img} alt="" /></Box>
                                <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "20px" }, fontWeight: "500" }}>Book A Call</Typography>
                            </Box>
                        </Box>
                        <Box sx={{display : "flex", gap: "10px", marginTop: "20px"}}>
                            <Box><img src={img3} alt="" /></Box>
                            <Box><img src={img3} alt="" /></Box>
                        </Box>
                    </Box>
                    <Box sx={{ width: {xs:"100%", lg: "48%"}, height: "350px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "40px" }}>
                        <Box sx={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Box sx={{display: "flex", alignItems: "center", gap: '10px'}}>
                                <Box><img src={img2} alt="" /></Box>
                                <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "30px" }, fontWeight: "600" }}>Web Design</Typography>
                            </Box>
                            <Box sx={{display: "flex", alignItems: "center", gap: '10px'}}>
                                <Box><img src={img} alt="" /></Box>
                                <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "20px" }, fontWeight: "500" }}>Book A Call</Typography>
                            </Box>
                        </Box>
                        <Box sx={{marginTop: "20px"}}>
                            <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "15px", lg: "18px" }, fontWeight: "400" }}>Our Web Design service is all about creating visually stunning and user-friendly websites that leave a lasting.</Typography>
                        </Box>
                        <Box sx={{marginTop: "20px", display : "flex", justifyContent: "end"}}>
                            <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "15px", lg: "30px" }, fontWeight: "500" }}>Starts From $1,500</Typography>
                        </Box>
                    </Box>
                    <Box sx={{ width: {xs:"100%", lg: "48%"}, height: "350px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "40px" }}>
                        <Box sx={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Box sx={{display: "flex", alignItems: "center", gap: '10px'}}>
                                <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "30px" }, fontWeight: "600" }}>Web Design</Typography>
                            </Box>
                            <Box sx={{display: "flex", alignItems: "center", gap: '10px'}}>
                                <Box><img src={img} alt="" /></Box>
                                <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "20px" }, fontWeight: "500" }}>Book A Call</Typography>
                            </Box>
                        </Box>
                        <Box sx={{display : "flex", gap: "10px", marginTop: "20px"}}>
                            <Box><img src={img3} alt="" /></Box>
                            <Box><img src={img3} alt="" /></Box>
                        </Box>
                    </Box>
                    <Box sx={{ width: {xs:"100%", lg: "48%"}, height: "350px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "40px" }}>
                        <Box sx={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Box sx={{display: "flex", alignItems: "center", gap: '10px'}}>
                                <Box><img src={img2} alt="" /></Box>
                                <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "30px" }, fontWeight: "600" }}>Web Design</Typography>
                            </Box>
                            <Box sx={{display: "flex", alignItems: "center", gap: '10px'}}>
                                <Box><img src={img} alt="" /></Box>
                                <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "20px" }, fontWeight: "500" }}>Book A Call</Typography>
                            </Box>
                        </Box>
                        <Box sx={{marginTop: "20px"}}>
                            <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "15px", lg: "18px" }, fontWeight: "400" }}>Our Web Design service is all about creating visually stunning and user-friendly websites that leave a lasting.</Typography>
                        </Box>
                        <Box sx={{marginTop: "20px", display : "flex", justifyContent: "end"}}>
                            <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "15px", lg: "30px" }, fontWeight: "500" }}>Starts From $1,500</Typography>
                        </Box>
                    </Box>
                    <Box sx={{ width: {xs:"100%", lg: "48%"}, height: "350px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "40px" }}>
                        <Box sx={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Box sx={{display: "flex", alignItems: "center", gap: '10px'}}>
                                <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "30px" }, fontWeight: "600" }}>Web Design</Typography>
                            </Box>
                            <Box sx={{display: "flex", alignItems: "center", gap: '10px'}}>
                                <Box><img src={img} alt="" /></Box>
                                <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "20px" }, fontWeight: "500" }}>Book A Call</Typography>
                            </Box>
                        </Box>
                        <Box sx={{display : "flex", gap: "10px", marginTop: "20px"}}>
                            <Box><img src={img3} alt="" /></Box>
                            <Box><img src={img3} alt="" /></Box>
                        </Box>
                    </Box>
                    <Box sx={{ width: {xs:"100%", lg: "48%"}, height: "350px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "40px" }}>
                        <Box sx={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Box sx={{display: "flex", alignItems: "center", gap: '10px'}}>
                                <Box><img src={img2} alt="" /></Box>
                                <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "30px" }, fontWeight: "600" }}>Web Design</Typography>
                            </Box>
                            <Box sx={{display: "flex", alignItems: "center", gap: '10px'}}>
                                <Box><img src={img} alt="" /></Box>
                                <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "20px" }, fontWeight: "500" }}>Book A Call</Typography>
                            </Box>
                        </Box>
                        <Box sx={{marginTop: "20px"}}>
                            <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "15px", lg: "18px" }, fontWeight: "400" }}>Our Web Design service is all about creating visually stunning and user-friendly websites that leave a lasting.</Typography>
                        </Box>
                        <Box sx={{marginTop: "20px", display : "flex", justifyContent: "end"}}>
                            <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "15px", lg: "30px" }, fontWeight: "500" }}>Starts From $1,500</Typography>
                        </Box>
                    </Box>
                    <Box sx={{ width: {xs:"100%", lg: "48%"}, height: "350px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "40px" }}>
                        <Box sx={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Box sx={{display: "flex", alignItems: "center", gap: '10px'}}>
                                <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "30px" }, fontWeight: "600" }}>Web Design</Typography>
                            </Box>
                            <Box sx={{display: "flex", alignItems: "center", gap: '10px'}}>
                                <Box><img src={img} alt="" /></Box>
                                <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "20px" }, fontWeight: "500" }}>Book A Call</Typography>
                            </Box>
                        </Box>
                        <Box sx={{display : "flex", gap: "10px", marginTop: "20px"}}>
                            <Box><img src={img3} alt="" /></Box>
                            <Box><img src={img3} alt="" /></Box>
                        </Box>
                    </Box>
                
                </Box>
            </Box>
        </>
    )
}
