/* Giải thích có căn cứ, đối chiếu với đề cương và tài liệu tham khảo.
Không thay đổi đáp án. Các mục chưa có căn cứ được để trống.
"reviewed" = có nguồn tham khảo nhưng chưa xác nhận đúng bộ SGK đang dùng.
"verified" = rút ra trực tiếp từ tư liệu trong đề cương. */
(function(){
const E = {
  "mc": {
    "1": {
      "explanation": "Quan điểm nhấn mạnh nhận thức lịch sử không chỉ là ghi lại sự kiện; nhà sử học liên tục đối thoại với chứng cứ quá khứ từ những câu hỏi của hiện tại.",
      "explanationSource": "https://sgkai.app/sach/sgk-lich-su-10-4755748913/bai/bai-4-hien-thuc-lich-su-va-lich-su-duoc-con-nguoi-nhan-thuc",
      "verificationStatus": "reviewed"
    },
    "2": {
      "explanation": "Sử học nghiên cứu quá khứ của con người và xã hội loài người. Hiện tượng tự nhiên thuần túy thuộc đối tượng của các khoa học tự nhiên; khi gắn với hoạt động con người, chúng có thể là bối cảnh lịch sử.",
      "explanationSource": "https://sgkai.app/sach/sgk-lich-su-10-4755748913/bai/bai-4-hien-thuc-lich-su-va-lich-su-duoc-con-nguoi-nhan-thuc",
      "verificationStatus": "reviewed"
    },
    "4": {
      "explanation": "Khi chưa có thư tịch, hình khắc trên vách đá và đồ vật là một cách lưu giữ, truyền đạt tri thức, sinh hoạt và quan niệm của người xưa.",
      "explanationSource": "https://sgkai.app/sach/sgk-lich-su-10-4755748913/bai/bai-5-tri-thuc-lich-su-va-cuoc-song",
      "verificationStatus": "reviewed"
    },
    "5": {
      "explanation": "Tìm hiểu lịch sử giúp giải thích những gì hiện tại kế thừa từ quá khứ và cung cấp kinh nghiệm để định hướng tương lai.",
      "explanationSource": "https://sgkai.app/sach/sgk-lich-su-10-4755748913/bai/bai-5-tri-thuc-lich-su-va-cuoc-song",
      "verificationStatus": "reviewed"
    },
    "6": {
      "explanation": "Hiểu biết lịch sử giúp nhận diện bản sắc của mình và hiểu nền tảng văn hóa của các cộng đồng khác, từ đó hỗ trợ giao lưu và hội nhập.",
      "explanationSource": "https://sgkai.app/sach/sgk-lich-su-10-4755748913/bai/bai-5-tri-thuc-lich-su-va-cuoc-song",
      "verificationStatus": "reviewed"
    },
    "7": {
      "explanation": "Kiến thức về lịch sử và văn hóa của dân tộc và thế giới giúp tôn trọng sự khác biệt và tiếp thu có chọn lọc các giá trị văn hóa, qua đó hỗ trợ hội nhập.",
      "explanationSource": "https://sgkai.app/sach/sgk-lich-su-10-4755748913/bai/bai-5-tri-thuc-lich-su-va-cuoc-song",
      "verificationStatus": "reviewed"
    },
    "8": {
      "explanation": "Hiểu lịch sử chung giúp cộng đồng nhận thức nguồn cội, ký ức và truyền thống, những yếu tố nuôi dưỡng ý thức dân tộc và bản sắc văn hóa.",
      "explanationSource": "https://sgkai.app/sach/sgk-lich-su-10-4755748913/bai/bai-5-tri-thuc-lich-su-va-cuoc-song",
      "verificationStatus": "reviewed"
    },
    "9": {
      "explanation": "Khám phá lịch sử cho thấy quá trình hình thành và phát triển các nền văn minh qua nhiều thời kỳ, chứ không chỉ phản ánh một thời điểm.",
      "explanationSource": "https://sgkai.app/sach/sgk-lich-su-10-4755748913/bai/bai-5-tri-thuc-lich-su-va-cuoc-song",
      "verificationStatus": "reviewed"
    },
    "10": {
      "explanation": "Sử học có chức năng giáo dục thông qua những kinh nghiệm, tấm gương và bài học từ quá khứ. Đề cương chọn phương án D; không nên hiểu rằng tổng kết bài học quá khứ hoàn toàn nằm ngoài hoạt động Sử học.",
      "explanationSource": "https://sgkai.app/sach/sgk-lich-su-10-4755748913/bai/bai-7-vai-tro-cua-su-hoc",
      "verificationStatus": "reviewed"
    },
    "11": {
      "explanation": "Các dòng sông lớn bồi đắp phù sa, tạo đồng bằng màu mỡ và nguồn nước cho canh tác, giúp cư dân định cư và phát triển nông nghiệp.",
      "explanationSource": "https://sgkai.app/sach/sgk-lich-su-10-4755748913/bai/bai-9-khai-niem-van-minh-mot-so-nen-van-minh-phuong-dong-thoi-co-trung-dai",
      "verificationStatus": "reviewed"
    },
    "12": {
      "explanation": "Phong trào Phục hưng đề cao giá trị con người và tư duy mới, phê phán những ràng buộc tư tưởng phong kiến, tạo chuyển biến quan trọng trong nhận thức châu Âu.",
      "explanationSource": "https://sgkai.app/sach/sgk-lich-su-10-4755748913/bai/bai-10-mot-so-nen-van-minh-phuong-tay-thoi-co-trung-dai",
      "verificationStatus": "reviewed"
    },
    "15": {
      "explanation": "Văn minh Hy Lạp – La Mã không hình thành tách biệt: cư dân Địa Trung Hải có giao lưu, tiếp thu những thành tựu từ phương Đông rồi phát triển thêm.",
      "explanationSource": "https://sgkai.app/sach/sgk-lich-su-10-4755748913/bai/bai-10-mot-so-nen-van-minh-phuong-tay-thoi-co-trung-dai",
      "verificationStatus": "reviewed"
    },
    "17": {
      "explanation": "Phục hưng là phong trào đổi mới tư tưởng và văn hóa, đề cao con người và phê phán trật tự phong kiến, không phải cuộc cách mạng kinh tế hay cuộc cách mạng lật đổ trực tiếp.",
      "explanationSource": "https://sgkai.app/sach/sgk-lich-su-10-4755748913/bai/bai-10-mot-so-nen-van-minh-phuong-tay-thoi-co-trung-dai",
      "verificationStatus": "reviewed"
    },
    "18": {
      "explanation": "Văn minh chỉ trình độ phát triển cao của văn hóa ở một giai đoạn xã hội; không đồng nghĩa với toàn bộ giá trị văn hóa được tạo ra trong mọi thời đại.",
      "explanationSource": "https://sgkai.app/sach/sgk-lich-su-10-4755748913/bai/bai-9-khai-niem-van-minh-mot-so-nen-van-minh-phuong-dong-thoi-co-trung-dai",
      "verificationStatus": "reviewed"
    },
    "19": {
      "explanation": "Văn hóa bao gồm tổng thể giá trị vật chất và tinh thần do con người sáng tạo trong tiến trình lịch sử; phạm vi của văn hóa rộng hơn trạng thái văn minh.",
      "explanationSource": "https://sgkai.app/sach/sgk-lich-su-10-4755748913/bai/bai-9-khai-niem-van-minh-mot-so-nen-van-minh-phuong-dong-thoi-co-trung-dai",
      "verificationStatus": "reviewed"
    },
    "21": {
      "explanation": "Giá trị lịch sử và văn hóa là cơ sở để nhận diện, bảo tồn và phát huy di sản; nghiên cứu Sử học giúp xác định tính xác thực và những giá trị cần giữ gìn.",
      "explanationSource": "https://sgkai.app/sach/sgk-lich-su-10-4755748913/bai/bai-7-vai-tro-cua-su-hoc",
      "verificationStatus": "reviewed"
    },
    "22": {
      "explanation": "Việc thiết kế, đo đạc và xây dựng kim tự tháp đòi hỏi kiến thức tính toán và hình học, nên đề cương chọn thành tựu toán học.",
      "explanationSource": "https://sgkai.app/sach/sgk-lich-su-10-4755748913/bai/bai-9-khai-niem-van-minh-mot-so-nen-van-minh-phuong-dong-thoi-co-trung-dai",
      "verificationStatus": "reviewed"
    },
    "24": {
      "explanation": "Hệ thống chữ số thập phân với số 0 là thành tựu toán học nổi bật của Ấn Độ, tạo nền tảng cho cách ghi số đang được dùng rộng rãi.",
      "explanationSource": "https://sgkai.app/sach/sgk-lich-su-10-4755748913/bai/bai-9-khai-niem-van-minh-mot-so-nen-van-minh-phuong-dong-thoi-co-trung-dai",
      "verificationStatus": "reviewed"
    },
    "25": {
      "explanation": "Chữ Quốc ngữ dùng các chữ cái thuộc hệ La-tinh, có bổ sung dấu và quy tắc ghi âm tiếng Việt; không xuất phát từ chữ tượng hình Trung Hoa.",
      "explanationSource": "https://sgkai.app/sach/sgk-lich-su-10-4755748913/bai/bai-10-mot-so-nen-van-minh-phuong-tay-thoi-co-trung-dai",
      "verificationStatus": "reviewed"
    },
    "27": {
      "explanation": "Nhiều công trình đền, chùa và điêu khắc Ấn Độ gắn với Phật giáo, Hin-đu giáo và các truyền thống tín ngưỡng, thể hiện ảnh hưởng của tôn giáo đối với nghệ thuật.",
      "explanationSource": "https://sgkai.app/sach/sgk-lich-su-10-4755748913/bai/bai-9-khai-niem-van-minh-mot-so-nen-van-minh-phuong-dong-thoi-co-trung-dai",
      "verificationStatus": "reviewed"
    },
    "29": {
      "explanation": "Số 0 cho phép biểu thị vị trí trong hệ đếm thập phân và thực hiện phép tính thuận tiện hơn, góp phần đơn giản hóa cách ghi số.",
      "explanationSource": "https://sgkai.app/sach/sgk-lich-su-10-4755748913/bai/bai-9-khai-niem-van-minh-mot-so-nen-van-minh-phuong-dong-thoi-co-trung-dai",
      "verificationStatus": "reviewed"
    },
    "31": {
      "explanation": "Bốn phát minh kỹ thuật thường được nhắc đến của Trung Hoa là giấy, kỹ thuật in, la bàn và thuốc súng; làm lịch không thuộc nhóm bốn phát minh này.",
      "explanationSource": "https://sgkai.app/sach/sgk-lich-su-10-4755748913/bai/bai-9-khai-niem-van-minh-mot-so-nen-van-minh-phuong-dong-thoi-co-trung-dai",
      "verificationStatus": "reviewed"
    },
    "34": {
      "explanation": "Người La Mã phát triển và sử dụng chữ La-tinh; hệ chữ này về sau được nhiều ngôn ngữ trên thế giới tiếp nhận.",
      "explanationSource": "https://sgkai.app/sach/sgk-lich-su-10-4755748913/bai/bai-10-mot-so-nen-van-minh-phuong-tay-thoi-co-trung-dai",
      "verificationStatus": "reviewed"
    },
    "36": {
      "explanation": "Tên gọi Phục hưng gắn với việc khôi phục và tiếp nhận các giá trị văn hóa, nghệ thuật, tư tưởng của Hy Lạp và La Mã cổ đại.",
      "explanationSource": "https://sgkai.app/sach/sgk-lich-su-10-4755748913/bai/bai-10-mot-so-nen-van-minh-phuong-tay-thoi-co-trung-dai",
      "verificationStatus": "reviewed"
    },
    "38": {
      "explanation": "Rô-mê-ô và Giu-li-ét là vở kịch của Sếch-xpia; các lựa chọn còn lại là tác phẩm thuộc những tác giả hoặc loại hình nghệ thuật khác.",
      "explanationSource": "https://sgkai.app/sach/sgk-lich-su-10-4755748913/bai/bai-10-mot-so-nen-van-minh-phuong-tay-thoi-co-trung-dai",
      "verificationStatus": "reviewed"
    },
    "40": {
      "explanation": "Kim tự tháp là công trình kiến trúc tiêu biểu của Ai Cập cổ đại, gắn với việc xây dựng lăng mộ cho các pha-ra-ông.",
      "explanationSource": "https://sgkai.app/sach/sgk-lich-su-10-4755748913/bai/bai-9-khai-niem-van-minh-mot-so-nen-van-minh-phuong-dong-thoi-co-trung-dai",
      "verificationStatus": "reviewed"
    }
  },
  "tf": {
    "1": {
      "2": {
        "explanation": "Tư liệu nêu khu di tích là địa điểm tham quan, du lịch nổi tiếng nhờ các giá trị lịch sử và văn hóa được UNESCO ghi danh.",
        "explanationSource": "Đề cương ôn tập Lịch sử 10 HK1 2026–2027, THPT Tĩnh Gia 1, phần II, tư liệu kèm câu hỏi.",
        "verificationStatus": "verified"
      },
      "3": {
        "explanation": "Tư liệu nói rõ đây vừa là điểm du lịch, vừa là nơi nghiên cứu khoa học; vì vậy di tích cũng là nguồn tư liệu lịch sử.",
        "explanationSource": "Đề cương ôn tập Lịch sử 10 HK1 2026–2027, THPT Tĩnh Gia 1, phần II, tư liệu kèm câu hỏi.",
        "verificationStatus": "verified"
      }
    },
    "2": {
      "0": {
        "explanation": "Tư liệu mô tả chùa hang trong bối cảnh các tôn giáo, kết hợp kiến trúc với điêu khắc và hội họa.",
        "explanationSource": "Đề cương ôn tập Lịch sử 10 HK1 2026–2027, THPT Tĩnh Gia 1, phần II, tư liệu kèm câu hỏi.",
        "verificationStatus": "verified"
      },
      "2": {
        "explanation": "Chùa hang là công trình kiến trúc phục vụ hoạt động tôn giáo, được khoét sâu vào vách núi.",
        "explanationSource": "Đề cương ôn tập Lịch sử 10 HK1 2026–2027, THPT Tĩnh Gia 1, phần II, tư liệu kèm câu hỏi.",
        "verificationStatus": "verified"
      },
      "3": {
        "explanation": "Tư liệu mô tả rõ sự kết hợp giữa kiến trúc, các bức chạm và tranh bích họa.",
        "explanationSource": "Đề cương ôn tập Lịch sử 10 HK1 2026–2027, THPT Tĩnh Gia 1, phần II, tư liệu kèm câu hỏi.",
        "verificationStatus": "verified"
      }
    },
    "3": {
      "0": {
        "explanation": "Bảng cho biết Ấn Độ là nơi ra đời Hin-đu giáo, Phật giáo và tiếp nhận Hồi giáo; Trung Hoa có nhiều trường phái tư tưởng, tôn giáo.",
        "explanationSource": "Đề cương ôn tập Lịch sử 10 HK1 2026–2027, THPT Tĩnh Gia 1, phần II, tư liệu kèm câu hỏi.",
        "verificationStatus": "verified"
      },
      "2": {
        "explanation": "Bảng nêu chữ viết Ấn Độ ảnh hưởng Thái Lan, Lào, Campuchia; chữ viết Trung Hoa ảnh hưởng Nhật Bản, Việt Nam.",
        "explanationSource": "Đề cương ôn tập Lịch sử 10 HK1 2026–2027, THPT Tĩnh Gia 1, phần II, tư liệu kèm câu hỏi.",
        "verificationStatus": "verified"
      }
    },
    "4": {
      "0": {
        "explanation": "Cả hai tư liệu đều liên hệ giá trị lịch sử và văn hóa với du lịch.",
        "explanationSource": "Đề cương ôn tập Lịch sử 10 HK1 2026–2027, THPT Tĩnh Gia 1, phần II, tư liệu kèm câu hỏi.",
        "verificationStatus": "verified"
      },
      "1": {
        "explanation": "Tư liệu 1 liệt kê di tích, công trình kiến trúc cùng lễ hội, văn nghệ dân gian: tương ứng giá trị vật thể và phi vật thể.",
        "explanationSource": "Đề cương ôn tập Lịch sử 10 HK1 2026–2027, THPT Tĩnh Gia 1, phần II, tư liệu kèm câu hỏi.",
        "verificationStatus": "verified"
      },
      "2": {
        "explanation": "Theo định nghĩa rộng trong tư liệu 1, công trình chùa có giá trị lịch sử, văn hóa có thể là tài nguyên du lịch văn hóa.",
        "explanationSource": "Đề cương ôn tập Lịch sử 10 HK1 2026–2027, THPT Tĩnh Gia 1, phần II, tư liệu kèm câu hỏi.",
        "verificationStatus": "verified"
      },
      "3": {
        "explanation": "Tư liệu 2 nêu các khía cạnh văn hóa chiếm khoảng 40% giá trị du lịch, không phải gần như toàn bộ.",
        "explanationSource": "Đề cương ôn tập Lịch sử 10 HK1 2026–2027, THPT Tĩnh Gia 1, phần II, tư liệu kèm câu hỏi.",
        "verificationStatus": "verified"
      }
    },
    "5": {
      "1": {
        "explanation": "Tư liệu liệt kê nhiều di tích, hiện vật tại Huế bị xâm hại, phá hoại.",
        "explanationSource": "Đề cương ôn tập Lịch sử 10 HK1 2026–2027, THPT Tĩnh Gia 1, phần II, tư liệu kèm câu hỏi.",
        "verificationStatus": "verified"
      },
      "2": {
        "explanation": "Tư liệu gọi 1.274 tỉ đồng là tổng mức đầu tư dự kiến cho bảo tồn, tu bổ, phục hồi, không phải tiền thu từ du lịch.",
        "explanationSource": "Đề cương ôn tập Lịch sử 10 HK1 2026–2027, THPT Tĩnh Gia 1, phần II, tư liệu kèm câu hỏi.",
        "verificationStatus": "verified"
      },
      "3": {
        "explanation": "Tư liệu xác định ý thức kém của người dân và khách tham quan là nguyên nhân quan trọng gây xâm hại di tích.",
        "explanationSource": "Đề cương ôn tập Lịch sử 10 HK1 2026–2027, THPT Tĩnh Gia 1, phần II, tư liệu kèm câu hỏi.",
        "verificationStatus": "verified"
      }
    },
    "6": {
      "0": {
        "explanation": "Tư liệu mô tả vùng đất đen phì nhiêu do phù sa sông Nin và cây trồng tạo nên.",
        "explanationSource": "Đề cương ôn tập Lịch sử 10 HK1 2026–2027, THPT Tĩnh Gia 1, phần II, tư liệu kèm câu hỏi.",
        "verificationStatus": "verified"
      },
      "1": {
        "explanation": "Tư liệu nhấn mạnh đất màu mỡ và sự tập trung dân cư, không đưa bằng chứng về nhiều bến cảng lớn.",
        "explanationSource": "Đề cương ôn tập Lịch sử 10 HK1 2026–2027, THPT Tĩnh Gia 1, phần II, tư liệu kèm câu hỏi.",
        "verificationStatus": "verified"
      },
      "2": {
        "explanation": "Dải đất màu mỡ ven sông thuận lợi cho canh tác nông nghiệp.",
        "explanationSource": "Đề cương ôn tập Lịch sử 10 HK1 2026–2027, THPT Tĩnh Gia 1, phần II, tư liệu kèm câu hỏi.",
        "verificationStatus": "verified"
      },
      "3": {
        "explanation": "Đất đai màu mỡ dọc sông giải thích việc hình thành nhiều làng mạc và thành phố.",
        "explanationSource": "Đề cương ôn tập Lịch sử 10 HK1 2026–2027, THPT Tĩnh Gia 1, phần II, tư liệu kèm câu hỏi.",
        "verificationStatus": "verified"
      }
    },
    "7": {
      "0": {
        "explanation": "Tư liệu nhấn mạnh thơ Đường và tiểu thuyết chương hồi là những thành tựu nổi bật.",
        "explanationSource": "Đề cương ôn tập Lịch sử 10 HK1 2026–2027, THPT Tĩnh Gia 1, phần II, tư liệu kèm câu hỏi.",
        "verificationStatus": "verified"
      },
      "1": {
        "explanation": "Ngô Thừa Ân được tư liệu nêu là tác giả Tây du kí, không phải nhà thơ Đường.",
        "explanationSource": "Đề cương ôn tập Lịch sử 10 HK1 2026–2027, THPT Tĩnh Gia 1, phần II, tư liệu kèm câu hỏi.",
        "verificationStatus": "verified"
      },
      "2": {
        "explanation": "Tư liệu ghi tiểu thuyết chương hồi đặc biệt phát triển dưới thời Minh, Thanh.",
        "explanationSource": "Đề cương ôn tập Lịch sử 10 HK1 2026–2027, THPT Tĩnh Gia 1, phần II, tư liệu kèm câu hỏi.",
        "verificationStatus": "verified"
      }
    },
    "8": {
      "0": {
        "explanation": "Câu trích dẫn gọi đất Ai Cập là món quà của dòng sông, đề cập vai trò bồi đắp của sông Nin.",
        "explanationSource": "Đề cương ôn tập Lịch sử 10 HK1 2026–2027, THPT Tĩnh Gia 1, phần II, tư liệu kèm câu hỏi.",
        "verificationStatus": "verified"
      },
      "1": {
        "explanation": "Cụm từ vùng đất được bồi đắp thêm cho thấy phù sa làm tăng diện tích đất.",
        "explanationSource": "Đề cương ôn tập Lịch sử 10 HK1 2026–2027, THPT Tĩnh Gia 1, phần II, tư liệu kèm câu hỏi.",
        "verificationStatus": "verified"
      },
      "2": {
        "explanation": "Tư liệu nói đến bồi đắp của dòng sông, không nói khí hậu mưa nhiều quanh năm là nguyên nhân chính.",
        "explanationSource": "Đề cương ôn tập Lịch sử 10 HK1 2026–2027, THPT Tĩnh Gia 1, phần II, tư liệu kèm câu hỏi.",
        "verificationStatus": "verified"
      },
      "3": {
        "explanation": "Sông Nin bồi đắp đất canh tác, là điều kiện quan trọng đối với đời sống kinh tế Ai Cập.",
        "explanationSource": "Đề cương ôn tập Lịch sử 10 HK1 2026–2027, THPT Tĩnh Gia 1, phần II, tư liệu kèm câu hỏi.",
        "verificationStatus": "verified"
      }
    }
  }
};
function apply(){
  const data=window.QUIZ_DATA; if(!data)return;
  for(const q of data.mc||[]){const e=E.mc[String(q.id)];if(!e)continue;
    if(!q.explanation)q.explanation=e.explanation;
    if(!q.explanationSource)q.explanationSource=e.explanationSource;
    if(!q.verificationStatus)q.verificationStatus=e.verificationStatus;
  }
  for(const q of data.tf||[]){const parts=E.tf[String(q.id)];if(!parts)continue;
    (q.statements||[]).forEach((s,i)=>{const e=parts[String(i)];if(!e)return;
      if(!s.explanation)s.explanation=e.explanation;
      if(!s.explanationSource)s.explanationSource=e.explanationSource;
      if(!s.verificationStatus)s.verificationStatus=e.verificationStatus;
    });
  }
}
apply();
})();
