import cv2
import math

# 1. Resmi yükle ve işle
resim = cv2.imread("hucre.jpg")
kopya_resim = resim.copy()
gri_resim = cv2.cvtColor(resim, cv2.COLOR_BGR2GRAY)
bulanik_resim = cv2.GaussianBlur(gri_resim, (7, 7), 0)
sinirlar = cv2.Canny(bulanik_resim, 50, 150) # Hassasiyeti biraz daha artırdık

# 2. Tüm şekilleri (konturları) bul
konturlar, _ = cv2.findContours(sinirlar, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

saglikli_sayisi = 0
anormal_sayisi = 0

# 3. Her bir şekli tek tek incele
for kontur in konturlar:
    alan = cv2.contourArea(kontur)
    
    # 4. Çok küçük noktaları (parazitleri) yoksay, sadece 200 pikselden büyük yapıları al
    if alan > 200: 
        cevre = cv2.arcLength(kontur, True)
        if cevre > 0:
            dairesellik = (4 * math.pi * alan) / (cevre * cevre)
            
            # 5. Sınıflandırma ve Renklendirme
            if dairesellik > 0.60:
                renk = (0, 255, 0) # Sağlıklı = Yeşil
                saglikli_sayisi += 1
            else:
                renk = (0, 0, 255) # Anormal = Kırmızı
                anormal_sayisi += 1
                
            # Hücrenin/Organelin etrafını çiz
            cv2.drawContours(kopya_resim, [kontur], -1, renk, 2)
            
            # Merkez noktasını bulup skoru hedefin tam üstüne minik yazdır
            M = cv2.moments(kontur)
            if M["m00"] != 0:
                cX = int(M["m10"] / M["m00"])
                cY = int(M["m01"] / M["m00"])
                cv2.putText(kopya_resim, f"{dairesellik:.1f}", (cX - 15, cY), cv2.FONT_HERSHEY_SIMPLEX, 0.4, (255, 255, 255), 1)

# 6. Genel Raporu Resmin Köşesine Yaz
cv2.putText(kopya_resim, f"Toplam: {saglikli_sayisi + anormal_sayisi}", (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 255, 0), 2)
cv2.putText(kopya_resim, f"Saglikli: {saglikli_sayisi}", (10, 60), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 255, 0), 2)
cv2.putText(kopya_resim, f"Anormal: {anormal_sayisi}", (10, 90), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 0, 255), 2)

# 7. Kaydet
cv2.imwrite("gelismis_analiz.jpg", kopya_resim)
print(f"Gelişmiş Analiz Bitti! Toplam {saglikli_sayisi + anormal_sayisi} yapı incelendi. Lütfen gelismis_analiz.jpg dosyasını aç.")