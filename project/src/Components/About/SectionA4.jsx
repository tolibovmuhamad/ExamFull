import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import img from "../../assets/Icon Container (3).png"

export default function SectionA4() {
    return (
        <>
            <Box sx={{ width: "100%", height: "auto", border: "1px solid #1F1F1F", padding: "15px", marginTop: "20px", borderRadius: "24px" }}>
                <Box sx={{ width: "100%", height: "156px", backgroundColor: "#1A1A1A", display: "flex", alignItems: "center", paddingLeft: "15px", borderRadius: "24px" }}>
                    <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "40px" }, fontWeight: "600" }}>Our Achievements</Typography>
                </Box>
                <Box sx={{ width: "100%", height: "auto", marginTop: "20px", display: "flex", flexDirection: { xs: "column", lg: "row" }, justifyContent: "space-between", gap: { xs: "20px" } }}>
                    <Box sx={{ width: { xs: "100%", lg: "24%" }, height: "auto", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "20px" }}>
                        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: "4px", backgroundColor: "#262626", borderRadius: "15px" }}><span style={{ fontSize: "16px", color: "#B3B3B2" }}>Date</span><Box sx={{ width: "4px", height: "4px", backgroundColor: "#CE7D63", borderRadius: "50%" }}></Box><span style={{ fontSize: "16px", color: "#E6E6E6" }}>October 2017</span></Box>
                            <Box><img src={img} alt="" /></Box>
                        </Box>
                        <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "30px" }, fontWeight: "500" , marginTop: "20px"}}>Digital Excellence Award</Typography>
                        <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "18px" }, fontWeight: "400" , marginTop: "20px"}}>Recognition for outstanding contributions to the digital industry, celebrating our ability to deliver exceptional web design and development solutions that push the boundaries of creativity and functionality.</Typography>
                    </Box>
                    <Box sx={{ width: { xs: "100%", lg: "24%" }, height: "auto", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "20px" }}>
                        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: "4px", backgroundColor: "#262626", borderRadius: "15px" }}><span style={{ fontSize: "16px", color: "#B3B3B2" }}>Date</span><Box sx={{ width: "4px", height: "4px", backgroundColor: "#CE7D63", borderRadius: "50%" }}></Box><span style={{ fontSize: "16px", color: "#E6E6E6" }}>October 2017</span></Box>
                            <Box><img src={img} alt="" /></Box>
                        </Box>
                        <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "30px" }, fontWeight: "500" , marginTop: "20px"}}>Digital Excellence Award</Typography>
                        <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "18px" }, fontWeight: "400" , marginTop: "20px"}}>Recognition for outstanding contributions to the digital industry, celebrating our ability to deliver exceptional web design and development solutions that push the boundaries of creativity and functionality.</Typography>
                    </Box>
                    <Box sx={{ width: { xs: "100%", lg: "24%" }, height: "auto", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "20px" }}>
                        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: "4px", backgroundColor: "#262626", borderRadius: "15px" }}><span style={{ fontSize: "16px", color: "#B3B3B2" }}>Date</span><Box sx={{ width: "4px", height: "4px", backgroundColor: "#CE7D63", borderRadius: "50%" }}></Box><span style={{ fontSize: "16px", color: "#E6E6E6" }}>October 2017</span></Box>
                            <Box><img src={img} alt="" /></Box>
                        </Box>
                        <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "30px" }, fontWeight: "500" , marginTop: "20px"}}>Digital Excellence Award</Typography>
                        <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "18px" }, fontWeight: "400" , marginTop: "20px"}}>Recognition for outstanding contributions to the digital industry, celebrating our ability to deliver exceptional web design and development solutions that push the boundaries of creativity and functionality.</Typography>
                    </Box>
                    <Box sx={{ width: { xs: "100%", lg: "24%" }, height: "auto", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "20px" }}>
                        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: "4px", backgroundColor: "#262626", borderRadius: "15px" }}><span style={{ fontSize: "16px", color: "#B3B3B2" }}>Date</span><Box sx={{ width: "4px", height: "4px", backgroundColor: "#CE7D63", borderRadius: "50%" }}></Box><span style={{ fontSize: "16px", color: "#E6E6E6" }}>October 2017</span></Box>
                            <Box><img src={img} alt="" /></Box>
                        </Box>
                        <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "30px" }, fontWeight: "500" , marginTop: "20px"}}>Digital Excellence Award</Typography>
                        <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "18px" }, fontWeight: "400" , marginTop: "20px"}}>Recognition for outstanding contributions to the digital industry, celebrating our ability to deliver exceptional web design and development solutions that push the boundaries of creativity and functionality.</Typography>
                    </Box>
                </Box>
            </Box>
        </>
    )
}
