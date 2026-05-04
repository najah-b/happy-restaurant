
function goToPageAppliances() {
    window.location.href = 'Appliances.html';
}

function goToPageaboutus() {
    window.location.href = 'aboutus.html';
}

function gotothepreviouspagaboutus() {
    window.location.href = 'aboutus.html';
}

function gotothepreviouspagehome() {
    window.location.href = 'home.html';
}

function goToPage(page) {
    window.location.href = page;
}


function togglePopup() {
    var popup = document.getElementById('popup');
    if (popup) {
        popup.style.display = (popup.style.display === 'none' || popup.style.display === '') ? 'block' : 'none';
    }
}

function closeModal() {
    $('#resultModal').hide();
}


window.onclick = function(event) {
    let modal = document.getElementById('resultModal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
};


$(document).ready(function() {
    

    $('.detail-trigger').on('change', function() {
        let detailsRow = $(this).closest('tr').next('.details-row');
        if (this.checked) {
            detailsRow.show();
        } else {
            detailsRow.hide();
        }
    });

  
    $('#btnContinue').on('click', function() {
        let selectedCount = $('.meal-select:checked').length;
        if (selectedCount === 0) {
            alert("يرجى اختيار وجبة واحدة على الأقل قبل المتابعة.");
            return;
        }
        $('#orderFormContainer').slideDown();
       
        $('html, body').animate({
            scrollTop: $("#orderFormContainer").offset().top
        }, 500);
    });

    
    $('#orderForm').on('submit', function(e) {
        e.preventDefault();

        let fullName = $('#fullName').val();
        let bankAccount = $('#bankAccount').val();
        let orderDate = $('#orderDate').val();
        let mobile = $('#mobile').val();

        let errors = [];

     
        let nameRegex = /^[a-zA-Z]+\s[a-zA-Z]+$/;
        if (fullName !== "" && !nameRegex.test(fullName)) {
            errors.push("الاسم يجب أن يكون بالإنجليزية ويتألف من اسم وكنية فقط.");
        }

       
        let bankRegex = /^\d{6}$/;
        if (!bankRegex.test(bankAccount)) {
            errors.push("رقم الحساب المصرفي يجب أن يتألف من 6 أرقام تماماً.");
        }

    
        let dateRegex = /^(0[1-9]|[12][0-9]|3[01])-(0[1-9]|1[0-2])-\d{4}$/;
        if (orderDate !== "" && !dateRegex.test(orderDate)) {
            errors.push("صيغة التاريخ غير صحيحة، يرجى استخدام dd-mm-yyyy.");
        }

       
        let mobileRegex = /^09(3|8|9|4|5|6)\d{7}$/;
        if (mobile !== "" && !mobileRegex.test(mobile)) {
            errors.push("رقم الموبايل يجب أن يطابق شبكات Syriatel أو MTN.");
        }

        if (errors.length > 0) {
            alert("أخطاء في الإدخال:\n" + errors.join("\n"));
            return;
        }

        calculateBill();
    });
});


function calculateBill() {
    let total = 0;
    let selectedMeals = [];

    $('.meal-select:checked').each(function() {
        let price = parseFloat($(this).val());
        let name = $(this).attr('data-name'); 
        total += price;
        selectedMeals.push(name + " (" + price + " ل.س)");
    });

    let tax = total * 0.10;
    let netAmount = total + tax;

    let billHtml = `
        <p><strong>الوجبات المختارة:</strong><br>${selectedMeals.join("<br>")}</p>
        <hr>
        <p>المجموع الإجمالي: ${total.toLocaleString()} ل.س</p>
        <p>الضريبة (10%): ${tax.toLocaleString()} ل.س</p>
        <p style="color: green; font-weight: bold;">المبلغ الصافي: ${netAmount.toLocaleString()} ل.س</p>
    `;

    $('#billDetails').html(billHtml);
    $('#resultModal').show();
}