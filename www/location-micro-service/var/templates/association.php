<!-- Template for Association -->
<p>Bonjour,</p>

<p>
    Nous vous communiquons les coordonnées de <?php echo $benevoleFullName ?>,  qui se propose de rejoindre votre association pour le poste de <?= $posteDescription ?>.
</p>

<?php if ($viewBenevole) { ?>
    <p>
        Son Téléphone : <?php echo $benevolePhone ?> et son adresse e-mail <?php echo $benevoleMail ?>.
    </p>
<?php } ?>

<p>
    Cette personne doit prendre contact avec vous, et si elle adhère à votre association en tant que bénévole, merci de nous en informer par retour de mail.
</p>

<p>
    L'équipe du CTB
</p>

