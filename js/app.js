const WHATSAPP_PHONE = "201221909607";

let currentWhatsappProduct = null;

function getOrderField(id) {
  return document.getElementById(id)?.value.trim() || "";
}

function getCustomerData() {
  return {
    name: getOrderField("waCustomerName"),
    phone: getOrderField("waCustomerPhone"),
    governorate: getOrderField("waCustomerGovernorate"),
    address: getOrderField("waCustomerAddress"),
  };
}

function buildWhatsappMessage(product) {
  const customer = getCustomerData();
  const lines = ["أهلاً Soul Bead ✦", "عايزة أأكد الطلب"];

  if (product?.name) lines.push(`المنتج: ${product.name}`);
  if (product?.desc) lines.push(`الوصف: ${product.desc}`);
  if (product?.imageUrl) lines.push(`الصورة: ${product.imageUrl}`);

  lines.push("", "بيانات العميل:");
  lines.push(`الاسم بالكامل: ${customer.name || "-"}`);
  lines.push(`رقم الهاتف: ${customer.phone || "-"}`);
  lines.push(`المحافظة: ${customer.governorate || "-"}`);
  lines.push(`العنوان بالتفصيل: ${customer.address || "-"}`);

  return lines.join("\n");
}

function updateWhatsappLink() {
  const waBtn = document.querySelector(".img-modal-wa-btn");
  if (!waBtn) return;

  const message = buildWhatsappMessage(currentWhatsappProduct);
  waBtn.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

function validateWhatsappOrder(event) {
  const customer = getCustomerData();
  const missing = [];

  if (!customer.name) missing.push("الاسم بالكامل");
  if (!customer.phone) missing.push("رقم الهاتف");
  if (!customer.governorate) missing.push("المحافظة");
  if (!customer.address) missing.push("العنوان بالتفصيل");

  if (missing.length) {
    event.preventDefault();
    toast(`من فضلك اكملي: ${missing.join("، ")}`);
    return false;
  }

  updateWhatsappLink();
  return true;
}

function openImg(src, name, imgPath, desc) {
  const modMask = document.getElementById("imgModMask");
  const modImg = document.getElementById("imgModBody");

  modImg.src = src;

  const baseUrl = window.location.href.replace(/[^/]*$/, "");
  const imageUrl = imgPath ? `${baseUrl}img/${imgPath}.jpeg` : "";

  currentWhatsappProduct = { name, desc, imageUrl };
  updateWhatsappLink();

  modMask.style.display = "flex";
}

function closeImg() {
  document.getElementById("imgModMask").style.display = "none";
}

document.addEventListener("input", (event) => {
  if (event.target.closest("#waOrderForm")) updateWhatsappLink();
});

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("waOrderBtn")?.addEventListener("click", validateWhatsappOrder);
});

renderCategories();

const allBtn = document.querySelector(".tag-btn[onclick*='all']");
if (allBtn) filterP("all", allBtn);
else renderProds("all");
