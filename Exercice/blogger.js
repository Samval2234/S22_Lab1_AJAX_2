let apikey = "AIzaSyByJiL407voPRmQyNAYZKWxBC5FuIlBIdQ";
let blogId = "8698899267502010836";
let MAUVAISblogId = "PAS_BON";
let html = "";

$.support.cors = true;
// $(document).ready(function() { ... }) = même chose que $(function() { ... }) : attend que le DOM soit prêt
$(document).ready(function() {
    // Étape 8 : blogId au lieu de MAUVAISblogId
    let url = "https://www.googleapis.com/blogger/v3/blogs/" + blogId + "/posts?key=" + apikey;

    let success = function(data) {
        // $.each parcourt chaque post reçu en JSON (data.items)
        $.each(data.items, function(index, value) {
            // Étape 12 : objet Date + toLocaleDateString() pour une date lisible
            let publishedDate = new Date(value.published);

            html += '<h3><a href="' + value.url + '">' + value.title + '</a></h3>'
                    + value.kind
                    + '<br>Publié par <a href="' + value.author.url + '">' + value.author.displayName + '</a>'
                    /* Étape 10 : items supplémentaires */
                    + '<br>Date de publication: ' + publishedDate.toLocaleDateString()
                    + '<br>Réponses: ' + value.replies.totalItems;
        });
        $("#posts").html(html);
    };

    // Étapes 6 et 7 : appel AJAX décommenté + gestion d'erreur avec .fail()
    $.get(url, null, success).fail(function(error) {
        console.log(error.responseText);
        alert(error.responseText);
    });
});
