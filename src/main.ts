import "./style.css";
import type { Produit, LignePanier } from "./types";
import { catalogue } from "./catalogue";
import { formatPrix } from "./outils";
import {
  ajouterAuPanier,
  retirerDuPanier,
  nombreArticles,
  totalPanier,
} from "./panier";

function trouver<T extends HTMLElement>(selecteur: string): T {
  const element = document.querySelector<T>(selecteur);
  if (!element) {
    throw new Error(`Élément ${selecteur} introuvable : vérifiez index.html`);
  }
  return element;
}

const zoneCatalogue = trouver<HTMLDivElement>("#catalogue");
const listePanier = trouver<HTMLUListElement>("#lignes-panier");
const zoneTotal = trouver<HTMLElement>("#total");
const compteur = trouver<HTMLSpanElement>("#compteur");
const champRecherche = trouver<HTMLInputElement>("#recherche");
const filtreCategorie = trouver<HTMLSelectElement>("#filtre-categorie");
let panier: LignePanier[] = [];
console.log("La boutique démarre");
console.log(catalogue);
console.log(formatPrix(62000));
function creerCarte(produit: Produit): HTMLElement {
  const carte = document.createElement("article");
  carte.className = "carte";

  const titre = document.createElement("h3");
  titre.textContent = produit.nom;

  const prix = document.createElement("p");
  prix.className = "prix";
  prix.textContent = formatPrix(produit.prix);

  const bouton = document.createElement("button");
  bouton.type = "button";
  if (produit.stock === 0) {
    bouton.textContent = "Épuisé";
    bouton.disabled = true;
  } else {
      bouton.textContent = "Ajouter au panier";
      bouton.addEventListener("click", () => {
        panier = ajouterAuPanier(panier, produit);
        afficherPanier();
      });
    }

  carte.append(titre, prix, bouton);
  return carte;
}

function afficherCatalogue(): void {
  zoneCatalogue.replaceChildren(...catalogue.map(creerCarte));
}

afficherCatalogue();
let essai: LignePanier[] = [];
essai = ajouterAuPanier(essai, catalogue[0]);
essai = ajouterAuPanier(essai, catalogue[0]);
essai = ajouterAuPanier(essai, catalogue[2]);
console.log(nombreArticles(essai), formatPrix(totalPanier(essai)));
console.log(retirerDuPanier(essai, 1).length);
function creerLignePanier(ligne: LignePanier): HTMLLIElement {
  const element = document.createElement("li");
  const montant = ligne.produit.prix * ligne.quantite;
  element.textContent = `${ligne.quantite} x ${ligne.produit.nom} : ${formatPrix(montant)}`;

  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.textContent = "Retirer";
  bouton.addEventListener("click", () => {
    panier = retirerDuPanier(panier, ligne.produit.id);
    afficherPanier();
  });

  element.append(bouton);
  return element;
}

function afficherPanier(): void {
  listePanier.replaceChildren(...panier.map(creerLignePanier));
  zoneTotal.textContent = formatPrix(totalPanier(panier));
  compteur.textContent = String(nombreArticles(panier));
}
afficherPanier();