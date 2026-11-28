(() => {
  const cartKey = "overfit_cart";
  const legacyCartKey = "steak_cart";
  const cartToggle = document.getElementById("cartToggle");
  const cartDrawer = document.getElementById("cartDrawer");
  const cartBackdrop = document.getElementById("cartBackdrop");
  const cartItemsList = document.getElementById("cartItemsList");
  const cartCountBadge = document.getElementById("cartCountBadge");
  const cartTotalPrice = document.getElementById("cartTotalPrice");
  const cartCheckout = document.getElementById("cartCheckout");
  const cartStatus = document.getElementById("cartStatus");
  const checkoutModal = document.getElementById("checkoutModal");
  const checkoutForm = document.getElementById("checkoutForm");
  const checkoutStatus = document.getElementById("checkoutStatus");
  const checkoutSummaryTotal = document.getElementById("checkoutSummaryTotal");
  const bankInfoBox = document.getElementById("bankInfoBox");
  const orderSuccessModal = document.getElementById("orderSuccessModal");
  const feedbackSuccessModal = document.getElementById("feedbackSuccessModal");
  const feedbackSuccessIcon = document.getElementById("feedbackSuccessIcon");
  const feedbackSuccessTitle = document.getElementById("feedbackSuccessTitle");
  const feedbackSuccessMessage = document.getElementById("feedbackSuccessMessage");
  const receiptOrderId = document.getElementById("receiptOrderId");
  const receiptCustomer = document.getElementById("receiptCustomer");
  const receiptPhone = document.getElementById("receiptPhone");
  const receiptAddress = document.getElementById("receiptAddress");
  const receiptPayment = document.getElementById("receiptPayment");
  const receiptTotal = document.getElementById("receiptTotal");
  const money = new Intl.NumberFormat("vi-VN");

  if (!cartToggle || !cartDrawer || !cartBackdrop || !cartItemsList || !cartCountBadge ||
    !cartTotalPrice || !cartCheckout || !cartStatus || !checkoutModal || !checkoutForm || !checkoutStatus) {
    return;
  }

  function readCart() {
    let rawCart;
    try {
      rawCart = window.localStorage.getItem(cartKey);
      if (rawCart === null) {
        const legacyRaw = window.localStorage.getItem(legacyCartKey);
        if (legacyRaw !== null) {
          rawCart = legacyRaw;
          window.localStorage.setItem(cartKey, legacyRaw);
          window.localStorage.removeItem(legacyCartKey);
        }
      }
    } catch (error) {
      throw new Error("Trình duyệt không cho phép truy cập giỏ hàng.");
    }

    if (rawCart === null) {
      return [];
    }

    let cart;
    try {
      cart = JSON.parse(rawCart);
    } catch (error) {
      throw new Error("Dữ liệu giỏ hàng bị lỗi. Hãy xóa dữ liệu trang web rồi thử lại.");
    }

    if (!Array.isArray(cart) || !cart.every((item) =>
      item && typeof item.title === "string" &&
      typeof item.variant === "string" &&
      typeof item.url === "string" &&
      Number.isSafeInteger(item.priceNum) && item.priceNum >= 0 &&
      Number.isSafeInteger(item.qty) && item.qty > 0
    )) {
      throw new Error("Dữ liệu giỏ hàng không hợp lệ. Hãy xóa dữ liệu trang web rồi thử lại.");
    }

    return cart;
  }

  function writeCart(cart) {
    try {
      window.localStorage.setItem(cartKey, JSON.stringify(cart));
    } catch (error) {
      throw new Error("Không thể lưu giỏ hàng trong trình duyệt.");
    }
  }

  function showCartStatus(message) {
    cartStatus.textContent = message;
  }

  function reportError(error) {
    console.error("Cart operation failed:", error);
    showCartStatus(error.message || "Không thể cập nhật giỏ hàng.");
  }

  function updateBodyScrollLock() {
    if (!document.body) return;
    const isLocked =
      cartDrawer.classList.contains("is-open") ||
      !checkoutModal.hidden ||
      Boolean(orderSuccessModal && !orderSuccessModal.hidden) ||
      Boolean(feedbackSuccessModal && !feedbackSuccessModal.hidden);
    document.body.style.overflow = isLocked ? "hidden" : "";
  }

  function showFeedbackModal(icon, title, message) {
    if (!feedbackSuccessModal) return;
    if (feedbackSuccessIcon) feedbackSuccessIcon.textContent = icon;
    if (feedbackSuccessTitle) feedbackSuccessTitle.textContent = title;
    if (feedbackSuccessMessage) {
      const strongEl = document.createElement("strong");
      strongEl.style.color = "inherit";
      strongEl.textContent = "Lưu ý:";
      feedbackSuccessMessage.replaceChildren(strongEl, document.createTextNode(" " + message));
    }
    feedbackSuccessModal.hidden = false;
    updateBodyScrollLock();
  }

  function renderCart(cart) {
    cartItemsList.replaceChildren();
    let quantity = 0;
    let total = 0;

    if (cart.length === 0) {
      const emptyState = document.createElement("div");
      emptyState.className = "cart-empty-state";

      const emptyMessage = document.createElement("p");
      emptyMessage.className = "cart-empty";
      emptyMessage.textContent = "Giỏ hàng của bạn đang trống.";

      const exploreBtn = document.createElement("a");
      exploreBtn.className = "cart-empty__btn";
      const productsUrl = cartItemsList.dataset.productsUrl || "/products/";
      exploreBtn.href = productsUrl;
      exploreBtn.textContent = "Khám phá sản phẩm ngay";
      exploreBtn.setAttribute("data-cart-close", "");

      emptyState.append(emptyMessage, exploreBtn);
      cartItemsList.append(emptyState);
    }

    cart.forEach((item, index) => {
      quantity += item.qty;
      total += item.priceNum * item.qty;

      const row = document.createElement("article");
      row.className = "cart-item";
      const description = document.createElement("div");
      const title = document.createElement("p");
      title.className = "cart-item__title";
      title.textContent = item.title;
      const variant = document.createElement("p");
      variant.className = "cart-item__variant";
      variant.textContent = item.variant;
      description.append(title, variant);

      const actions = document.createElement("div");
      const subtotal = document.createElement("strong");
      subtotal.textContent = `${money.format(item.priceNum * item.qty)}đ`;
      const quantityControls = document.createElement("div");
      quantityControls.className = "cart-item__quantity-controls";
      const quantityLabel = document.createElement("label");
      quantityLabel.className = "cart-item__quantity-label";
      quantityLabel.htmlFor = `cartQuantity-${index}`;
      quantityLabel.textContent = "Số lượng";
      const decreaseButton = document.createElement("button");
      decreaseButton.className = "cart-item__quantity-button";
      decreaseButton.type = "button";
      decreaseButton.dataset.cartQuantityChange = "-1";
      decreaseButton.dataset.cartIndex = String(index);
      decreaseButton.setAttribute("aria-label", `Giảm số lượng ${item.title}`);
      decreaseButton.textContent = "-";
      const quantityInput = document.createElement("input");
      quantityInput.className = "cart-item__quantity-input";
      quantityInput.id = `cartQuantity-${index}`;
      quantityInput.type = "number";
      quantityInput.min = "1";
      quantityInput.step = "1";
      quantityInput.value = String(item.qty);
      quantityInput.dataset.cartQuantityIndex = String(index);
      quantityInput.setAttribute("aria-label", `Số lượng ${item.title} muốn mua`);
      const increaseButton = document.createElement("button");
      increaseButton.className = "cart-item__quantity-button";
      increaseButton.type = "button";
      increaseButton.dataset.cartQuantityChange = "1";
      increaseButton.dataset.cartIndex = String(index);
      increaseButton.setAttribute("aria-label", `Tăng số lượng ${item.title}`);
      increaseButton.textContent = "+";
      const removeButton = document.createElement("button");
      removeButton.className = "cart-item__remove";
      removeButton.type = "button";
      removeButton.dataset.cartRemove = String(index);
      removeButton.textContent = "Xóa sản phẩm";
      quantityControls.append(quantityLabel, decreaseButton, quantityInput, increaseButton);
      actions.append(subtotal, quantityControls, removeButton);
      row.append(description, actions);
      cartItemsList.append(row);
    });

    cartCountBadge.textContent = String(quantity);
    cartTotalPrice.textContent = `${money.format(total)}đ`;
    cartCheckout.disabled = cart.length === 0;
  }

  function refreshCart() {
    renderCart(readCart());
    showCartStatus("");
  }

  function setCartQuantity(index, quantity) {
    try {
      const cart = readCart();
      if (!Number.isInteger(index) || index < 0 || index >= cart.length) {
        throw new Error("Không tìm thấy sản phẩm cần cập nhật trong giỏ hàng.");
      }
      if (!Number.isSafeInteger(quantity) || quantity < 1) {
        showCartStatus("Số lượng phải là số nguyên lớn hơn 0.");
        renderCart(cart);
        return;
      }

      cart[index].qty = quantity;
      writeCart(cart);
      renderCart(cart);
      showCartStatus(`Đã cập nhật số lượng "${cart[index].title}".`);
    } catch (error) {
      reportError(error);
    }
  }

  function setDrawerOpen(open) {
    cartDrawer.classList.toggle("is-open", open);
    cartDrawer.setAttribute("aria-hidden", String(!open));
    cartDrawer.toggleAttribute("inert", !open);
    cartBackdrop.hidden = !open;
    cartToggle.setAttribute("aria-expanded", String(open));
    if (open) {
      cartToggle.setAttribute("aria-label", "Đóng giỏ hàng");
      try {
        refreshCart();
      } catch (error) {
        reportError(error);
      }
    } else {
      cartToggle.setAttribute("aria-label", "Mở giỏ hàng");
    }
    updateBodyScrollLock();
  }

  function setCheckoutOpen(open) {
    checkoutModal.hidden = !open;
    if (open) {
      checkoutStatus.textContent = "";
      try {
        const cart = readCart();
        const total = cart.reduce((acc, item) => acc + item.priceNum * item.qty, 0);
        if (checkoutSummaryTotal) {
          checkoutSummaryTotal.textContent = `${money.format(total)}đ`;
        }
      } catch (e) { }
      const firstInput = checkoutForm.querySelector("input[name='name']");
      if (firstInput) {
        setTimeout(() => firstInput.focus(), 60);
      }
    }
    updateBodyScrollLock();
  }

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) {
      return;
    }

    const quantityButton = target.closest("[data-quantity-change]");
    if (quantityButton) {
      const input = document.getElementById("productQuantity");
      if (!input) {
        return;
      }
      const delta = Number(quantityButton.dataset.quantityChange);
      const current = parseInt(input.value, 10) || 1;
      const rawNext = delta > 0 && current > Number.MAX_SAFE_INTEGER - delta
        ? Number.MAX_SAFE_INTEGER
        : Math.max(1, current + delta);
      const next = Math.min(Number.MAX_SAFE_INTEGER, rawNext);
      input.value = String(next);
      input.dispatchEvent(new Event("change", { bubbles: true }));
      return;
    }

    const addButton = target.closest("[data-cart-add]");
    if (addButton) {
      const product = addButton.closest("[data-product-title]");
      const quantityInput = document.getElementById("productQuantity");
      const variantSelect = document.getElementById("productVariant");
      const status = document.getElementById("productCartStatus");
      if (!product || !quantityInput || !status) {
        return;
      }

      try {
        const title = product.dataset.productTitle;
        const url = product.dataset.productUrl;
        const basePrice = Number(product.dataset.productPrice);
        const variant = variantSelect ? variantSelect.value : "Mặc định";
        const variantPrice = variant.match(/\(([\d.,]+)\s*đ\)/i);
        const priceNum = variantPrice
          ? Number(variantPrice[1].replace(/[.,]/g, ""))
          : basePrice;
        const qty = Number(quantityInput.value);
        if (!title || !url || !Number.isSafeInteger(priceNum) || priceNum <= 0 ||
          !Number.isSafeInteger(qty) || qty < 1) {
          throw new Error("Thông tin sản phẩm hoặc số lượng không hợp lệ.");
        }

        const cart = readCart();
        const existingItem = cart.find((item) => item.url === url && item.variant === variant);
        if (existingItem) {
          const nextQty = existingItem.qty + qty;
          if (qty > Number.MAX_SAFE_INTEGER - existingItem.qty || !Number.isSafeInteger(nextQty)) {
            throw new Error("Số lượng sản phẩm vượt quá giới hạn cho phép.");
          }
          existingItem.qty = nextQty;
        } else {
          cart.push({ title, url, priceNum, variant, qty });
        }
        writeCart(cart);
        renderCart(cart);
        status.textContent = `Đã thêm ${title} vào giỏ hàng.`;
      } catch (error) {
        console.error("Unable to add product to cart:", error);
        status.textContent = error.message || "Không thể thêm sản phẩm vào giỏ hàng.";
      }
      return;
    }

    const cartQuantityButton = target.closest("[data-cart-quantity-change]");
    if (cartQuantityButton) {
      try {
        const cart = readCart();
        const index = Number(cartQuantityButton.dataset.cartIndex);
        const delta = Number(cartQuantityButton.dataset.cartQuantityChange);
        if (!Number.isInteger(index) || index < 0 || index >= cart.length ||
          (delta !== -1 && delta !== 1)) {
          throw new Error("Không tìm thấy sản phẩm cần cập nhật trong giỏ hàng.");
        }
        if (cart[index].qty + delta < 1) {
          showCartStatus("Số lượng tối thiểu là 1. Dùng “Xóa sản phẩm” nếu muốn bỏ dòng này.");
          return;
        }
        setCartQuantity(index, cart[index].qty + delta);
      } catch (error) {
        reportError(error);
      }
      return;
    }

    const removeButton = target.closest("[data-cart-remove]");
    if (removeButton) {
      try {
        const cart = readCart();
        const index = Number(removeButton.dataset.cartRemove);
        if (!Number.isInteger(index) || index < 0 || index >= cart.length) {
          throw new Error("Không tìm thấy sản phẩm cần xóa khỏi giỏ hàng.");
        }
        const removedTitle = cart[index].title;
        cart.splice(index, 1);
        writeCart(cart);
        renderCart(cart);
        showCartStatus(`Đã xóa toàn bộ "${removedTitle}" khỏi giỏ hàng.`);
      } catch (error) {
        reportError(error);
      }
      return;
    }

    if (target.closest("#cartToggle")) {
      setDrawerOpen(!cartDrawer.classList.contains("is-open"));
    } else if (target.closest("#cartBackdrop") || target.closest("[data-cart-close]")) {
      setDrawerOpen(false);
    } else if (target.closest("#cartCheckout")) {
      try {
        const cart = readCart();
        if (cart.length === 0) {
          showCartStatus("Giỏ hàng chưa có sản phẩm nào.");
          return;
        }
        setDrawerOpen(false);
        setCheckoutOpen(true);
      } catch (error) {
        reportError(error);
      }
    } else if (target.closest("[data-checkout-close]") || target === checkoutModal) {
      setCheckoutOpen(false);
    } else if (target.closest("[data-success-close]") || target === orderSuccessModal) {
      if (orderSuccessModal) {
        orderSuccessModal.hidden = true;
        updateBodyScrollLock();
      }
    } else if (target.closest("[data-feedback-close]") || target === feedbackSuccessModal) {
      if (feedbackSuccessModal) {
        feedbackSuccessModal.hidden = true;
        updateBodyScrollLock();
      }
    }

    const expandBtn = target.closest("[data-expand-category]");
    if (expandBtn) {
      const catId = expandBtn.dataset.expandCategory;
      const grid = document.querySelector(`[data-category-grid="${catId}"]`);
      if (grid) {
        const hiddenItems = grid.querySelectorAll(".bsp-card--hidden");
        const BATCH = 8;
        const toShow = Array.from(hiddenItems).slice(0, BATCH);
        toShow.forEach((el) => {
          el.classList.remove("bsp-card--hidden");
          el.classList.add("bsp-card--animating");
        });

        const remaining = grid.querySelectorAll(".bsp-card--hidden").length;
        if (remaining === 0) {
          expandBtn.parentElement.style.display = "none";
        } else {
          const span = expandBtn.querySelector("span");
          if (span) {
            span.textContent = `Xem thêm (còn ${remaining} sản phẩm) ↓`;
          }
        }
      }
      return;
    }

    const bspBtn = target.closest("#bspLoadMoreBtn");
    if (bspBtn) {
      const grid = document.getElementById("bspProductGrid");
      if (grid) {
        const hiddenCards = grid.querySelectorAll(".bsp-card--hidden");
        const BATCH = 8;
        const toShow = Array.from(hiddenCards).slice(0, BATCH);

        toShow.forEach((card) => {
          card.classList.remove("bsp-card--hidden");
          card.classList.add("bsp-card--animating");
        });

        const remaining = grid.querySelectorAll(".bsp-card--hidden").length;
        if (remaining === 0) {
          const wrapper = document.getElementById("bspLoadMoreWrapper");
          if (wrapper) wrapper.style.display = "none";
        } else {
          const span = bspBtn.querySelector("span");
          if (span) {
            span.textContent = `Xem thêm sản phẩm (${remaining} còn lại) ↓`;
          }
        }
      }
      return;
    }
  });

  function normalizeProductQuantityInput(input) {
    const val = parseInt(input.value, 10);
    if (isNaN(val) || val < 1) {
      input.value = "1";
      return;
    }
    if (Number.isSafeInteger(val)) {
      input.value = String(val);
    }
  }

  document.addEventListener("change", (event) => {
    const target = event.target;
    if (!target) return;

    if (target.id === "productQuantity") {
      normalizeProductQuantityInput(target);
      return;
    }

    if (target instanceof HTMLInputElement && target.name === "payment") {
      if (bankInfoBox) {
        bankInfoBox.hidden = target.value !== "bank";
      }
      return;
    }

    if (!(target instanceof HTMLInputElement) || !target.matches("[data-cart-quantity-index]")) {
      return;
    }
    setCartQuantity(Number(target.dataset.cartQuantityIndex), Number(target.value));
  });

  document.addEventListener("input", (event) => {
    const target = event.target;
    if (target && target.id === "productQuantity") {
      target.value = target.value.replace(/[^0-9]/g, "");
    }
  });

  document.addEventListener("focusout", (event) => {
    const target = event.target;
    if (target && target.id === "productQuantity") {
      normalizeProductQuantityInput(target);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setCheckoutOpen(false);
      setDrawerOpen(false);
      if (orderSuccessModal) {
        orderSuccessModal.hidden = true;
      }
      if (feedbackSuccessModal) {
        feedbackSuccessModal.hidden = true;
      }
      updateBodyScrollLock();
    }
  });

  document.addEventListener("submit", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLFormElement)) return;

    if (target.matches("#contactForm, .form")) {
      event.preventDefault();
      if (!target.reportValidity()) return;
      showFeedbackModal(
        "✉️",
        "Gửi Tin Nhắn Thành Công!",
        "Đây chỉ là hộp thoại mô phỏng, không có thông tin nào được gửi đi hay lưu lại."
      );
      target.reset();
      return;
    }
  });

  checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    checkoutStatus.textContent = "";

    ["name", "phone", "address", "note"].forEach((fieldName) => {
      const field = checkoutForm.querySelector(`[name="${fieldName}"]`);
      if (field && typeof field.value === "string") {
        field.value = field.value.trim();
      }
    });

    const isValid = checkoutForm.reportValidity();
    const formData = new FormData(checkoutForm);
    const name = (formData.get("name") || "").toString().trim();
    const phone = (formData.get("phone") || "").toString().trim();
    const address = (formData.get("address") || "").toString().trim();

    if (!name || !phone || !address) {
      checkoutStatus.textContent = "Vui lòng nhập đầy đủ họ tên, số điện thoại và địa chỉ giao hàng.";
      return;
    }

    if (!isValid) {
      return;
    }

    const paymentVal = formData.get("payment");
    const payment = paymentVal === "bank" ? "Chuyển khoản Ngân hàng" : "Thanh toán khi nhận hàng (COD)";

    let cart = [];
    try {
      cart = readCart();
    } catch (e) {
      cart = [];
    }

    const total = cart.reduce((acc, item) => acc + item.priceNum * item.qty, 0);
    const orderId = `#OM-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    if (receiptOrderId) receiptOrderId.textContent = orderId;
    if (receiptCustomer) receiptCustomer.textContent = name;
    if (receiptPhone) receiptPhone.textContent = phone;
    if (receiptAddress) receiptAddress.textContent = address;
    if (receiptPayment) receiptPayment.textContent = payment;
    if (receiptTotal) receiptTotal.textContent = `${money.format(total)}đ`;

    try {
      writeCart([]);
    } catch (error) {
      reportError(error);
    }
    renderCart([]);

    setCheckoutOpen(false);
    if (orderSuccessModal) {
      orderSuccessModal.hidden = false;
      updateBodyScrollLock();
    }
    checkoutForm.reset();
    if (bankInfoBox) {
      bankInfoBox.hidden = true;
    }
  });

  function syncCartFromStorage() {
    try {
      refreshCart();
    } catch (error) {
      reportError(error);
    }
  }

  function handlePageReturn() {
    syncCartFromStorage();
    if (typeof window.requestAnimationFrame === "function") {
      window.requestAnimationFrame(syncCartFromStorage);
    }
    window.setTimeout(syncCartFromStorage, 60);
  }

  window.addEventListener("pageshow", handlePageReturn);
  window.addEventListener("focus", syncCartFromStorage);
  window.addEventListener("popstate", handlePageReturn);
  window.addEventListener("storage", (event) => {
    if (event.key === cartKey || event.key === legacyCartKey) {
      syncCartFromStorage();
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      handlePageReturn();
    }
  });

  syncCartFromStorage();
})();
