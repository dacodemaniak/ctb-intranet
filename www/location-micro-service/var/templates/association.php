<!-- Template for Association -->
<p>Bonjour,</p>

<p>
    Nous vous communiquons les coordonnées de <?= $benevoleFullName ?>,  qui se propose de rejoindre votre association pour le poste de <?= $posteDescription ?>.
</p>

<?php if ($viewBenevole) { ?>
    <p>
        Son Téléphone : <?= $benevolePhone ?> et son adresse e-mail <?= $benevoleMail ?>.
    </p>
<?php } ?>

<p>
    Cette personne doit prendre contact avec vous, et si elle adhère à votre association en tant que bénévole, merci de nous en informer par retour de mail.
</p>

<p>
    L'équipe du CTB
</p>

