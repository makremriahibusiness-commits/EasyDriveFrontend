import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
export interface Vehicle { id:number; immatriculation:string; marque:string; modele:string; annee:number; couleur:string; carburant:string; boite:string; nbPlaces:number; kilometrage:number; prixJournalier:number; statut:string; imageUrl:string }
export interface Client { id:number; cin:string; nom:string; prenom:string; dateNaissance:string; email:string; telephone:string; adresse:string; numeroPermis:string; dateExpirationPermis:string; categorieClient:string; dateInscription?:string }
export interface Rental { id:number; clientId:number; vehiculeId:number; dateDebut:string; dateFinPrevue:string; statut:string; montantTotal:number; penalite:number; kmDepart?:number }
@Injectable({providedIn:'root'}) export class ApiService {
 private http=inject(HttpClient); private base='http://localhost:8080/api';
 vehicles():Observable<Vehicle[]>{return this.http.get<Vehicle[]>(`${this.base}/vehicules`)}
 clients(q=''):Observable<Client[]>{return this.http.get<Client[]>(`${this.base}/clients`,{params:q?{q}:{}})}
 rentals():Observable<Rental[]>{return this.http.get<Rental[]>(`${this.base}/locations`)}
 stats():Observable<any>{return this.http.get(`${this.base}/locations/statistiques`)}
 createVehicle(data:any):Observable<Vehicle>{return this.http.post<Vehicle>(`${this.base}/vehicules`,data)}
 createClient(data:any):Observable<Client>{return this.http.post<Client>(`${this.base}/clients`,data)}
 simulation(data:any):Observable<any>{return this.http.post(`${this.base}/locations/simulation`,data)}
 createRental(data:any):Observable<Rental>{return this.http.post<Rental>(`${this.base}/locations`,data)}
 action(id:number,action:string,data?:any):Observable<Rental>{return this.http.patch<Rental>(`${this.base}/locations/${id}/${action}`,data??{})}
}
