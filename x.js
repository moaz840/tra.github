

  
    function sendToWhatsApp() {
      // ⚠️ اكتب رقم تليفونك بالرمز الدولي بدون (+) أو أصفار في البداية
      // مثال لمصر: 201012345678
      const phoneNumber = "201206380288"; 
      
      const message = document.getElementById("messageInput").value;

      if (!message.trim()) {
        alert("برجاء كتابة نص أولاً!");
        return;
      }

      // تحويل النص لتنسيق يفهمه الـ URL (لحل مشكلة المسافات والسطور الجديدة)
      const encodedMessage = encodeURIComponent(message);

      // فتح رابط الواتساب المباشر في تبويب جديد
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
      
      window.open(whatsappUrl, '_blank');
    }
