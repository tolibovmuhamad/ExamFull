import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import img from "../assets/Button (4).png"
import img1 from "../assets/Image (79).png"

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';

import { Pagination } from 'swiper/modules';

export default function Section5() {
    return (
        <>
            <Box sx={{ width: "100%", height: "auto", border: "1px solid #1F1F1F", padding: "15px", marginTop: "20px", borderRadius: "24px" }}>
                <Box sx={{ width: "100%", height: "156px", backgroundColor: "#1A1A1A", display: "flex", alignItems: "center", paddingLeft: "15px", borderRadius: "24px" }}>
                    <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "40px" }, fontWeight: "600" }}>Testimonials</Typography>
                </Box>
                <Box sx={{ width: "100%", height: "auto", marginTop: "20px" }}>
                    <Swiper
                        slidesPerView={1} 
                        spaceBetween={20}
                        pagination={{ clickable: true }}
                        modules={[Pagination]}
                        breakpoints={{
                            1024: {
                                slidesPerView: 3, 
                                spaceBetween: 30,
                            },
                        }}
                        className="mySwiper"
                    >
                        <SwiperSlide>
                            <Box sx={{ height: "368px", backgroundColor: "#1A1A1A", borderRadius: "24px" }}>
                                <Box sx={{ padding: "20px" }}>
                                    <Typography sx={{ color: "#F9EFEC", fontSize: "24px", fontWeight: "500" }}>NexGen turned our business around!</Typography>
                                    <Typography sx={{ color: "#B3B3B2", fontSize: "16px", fontWeight: "400", marginTop: '20px' }}>Their digital marketing strategies helped us reach new customers and increase our revenue by 30% within just a few months. Highly recommended!</Typography>
                                </Box>
                                <Box sx={{ display: "flex", alignItems: "center", marginTop: '20px', width: "100%", backgroundColor: "#1F1F1F", height: "120px", borderRadius: "20px", padding: "20px", gap: "20px" }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                        <Box><img src={img1} alt="" /></Box>
                                        <Typography sx={{ fontSize: "20px", color: '#F3DFD8' }}>Sarah Thompson</Typography>
                                    </Box>
                                    <Box><img src={img} alt="" /></Box>
                                </Box>
                            </Box>
                        </SwiperSlide>
                        <SwiperSlide>
                            <Box sx={{ height: "368px", backgroundColor: "#1A1A1A", borderRadius: "24px" }}>
                                <Box sx={{ padding: "20px" }}>
                                    <Typography sx={{ color: "#F9EFEC", fontSize: "24px", fontWeight: "500" }}>NexGen turned our business around!</Typography>
                                    <Typography sx={{ color: "#B3B3B2", fontSize: "16px", fontWeight: "400", marginTop: '20px' }}>Their digital marketing strategies helped us reach new customers and increase our revenue by 30% within just a few months. Highly recommended!</Typography>
                                </Box>
                                <Box sx={{ display: "flex", alignItems: "center", marginTop: '20px', width: "100%", backgroundColor: "#1F1F1F", height: "120px", borderRadius: "20px", padding: "20px", gap: "20px" }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                        <Box><img src={img1} alt="" /></Box>
                                        <Typography sx={{ fontSize: "20px", color: '#F3DFD8' }}>Sarah Thompson</Typography>
                                    </Box>
                                    <Box><img src={img} alt="" /></Box>
                                </Box>
                            </Box>
                        </SwiperSlide>
                        <SwiperSlide>
                            <Box sx={{ height: "368px", backgroundColor: "#1A1A1A", borderRadius: "24px" }}>
                                <Box sx={{ padding: "20px" }}>
                                    <Typography sx={{ color: "#F9EFEC", fontSize: "24px", fontWeight: "500" }}>NexGen turned our business around!</Typography>
                                    <Typography sx={{ color: "#B3B3B2", fontSize: "16px", fontWeight: "400", marginTop: '20px' }}>Their digital marketing strategies helped us reach new customers and increase our revenue by 30% within just a few months. Highly recommended!</Typography>
                                </Box>
                                <Box sx={{ display: "flex", alignItems: "center", marginTop: '20px', width: "100%", backgroundColor: "#1F1F1F", height: "120px", borderRadius: "20px", padding: "20px", gap: "20px" }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                        <Box><img src={img1} alt="" /></Box>
                                        <Typography sx={{ fontSize: "20px", color: '#F3DFD8' }}>Sarah Thompson</Typography>
                                    </Box>
                                    <Box><img src={img} alt="" /></Box>
                                </Box>
                            </Box>
                        </SwiperSlide>
                        <SwiperSlide>
                            <Box sx={{ height: "368px", backgroundColor: "#1A1A1A", borderRadius: "24px" }}>
                                <Box sx={{ padding: "20px" }}>
                                    <Typography sx={{ color: "#F9EFEC", fontSize: "24px", fontWeight: "500" }}>NexGen turned our business around!</Typography>
                                    <Typography sx={{ color: "#B3B3B2", fontSize: "16px", fontWeight: "400", marginTop: '20px' }}>Their digital marketing strategies helped us reach new customers and increase our revenue by 30% within just a few months. Highly recommended!</Typography>
                                </Box>
                                <Box sx={{ display: "flex", alignItems: "center", marginTop: '20px', width: "100%", backgroundColor: "#1F1F1F", height: "120px", borderRadius: "20px", padding: "20px", gap: "20px" }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                        <Box><img src={img1} alt="" /></Box>
                                        <Typography sx={{ fontSize: "20px", color: '#F3DFD8' }}>Sarah Thompson</Typography>
                                    </Box>
                                    <Box><img src={img} alt="" /></Box>
                                </Box>
                            </Box>
                        </SwiperSlide>
                        <SwiperSlide>
                            <Box sx={{ height: "368px", backgroundColor: "#1A1A1A", borderRadius: "24px" }}>
                                <Box sx={{ padding: "20px" }}>
                                    <Typography sx={{ color: "#F9EFEC", fontSize: "24px", fontWeight: "500" }}>NexGen turned our business around!</Typography>
                                    <Typography sx={{ color: "#B3B3B2", fontSize: "16px", fontWeight: "400", marginTop: '20px' }}>Their digital marketing strategies helped us reach new customers and increase our revenue by 30% within just a few months. Highly recommended!</Typography>
                                </Box>
                                <Box sx={{ display: "flex", alignItems: "center", marginTop: '20px', width: "100%", backgroundColor: "#1F1F1F", height: "120px", borderRadius: "20px", padding: "20px", gap: "20px" }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                        <Box><img src={img1} alt="" /></Box>
                                        <Typography sx={{ fontSize: "20px", color: '#F3DFD8' }}>Sarah Thompson</Typography>
                                    </Box>
                                    <Box><img src={img} alt="" /></Box>
                                </Box>
                            </Box>
                        </SwiperSlide>
                    </Swiper>
                </Box>
            </Box >
        </>
    )
}
