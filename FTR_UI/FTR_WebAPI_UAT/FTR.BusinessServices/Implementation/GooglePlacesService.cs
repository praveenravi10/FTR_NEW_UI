using GoogleMapsAPI.NET.API.Client;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using FTR.BusinessObjects;
using GoogleMapsAPI.NET.Requests;
using GoogleMapsAPI.NET.API.Places.Responses;
using GoogleMapsAPI.NET.API.Places.Components;
using GoogleMapsAPI.NET.API.Places.Enums;
using GoogleMapsAPI.NET.API.Geocoding.Components;

namespace FTR.BusinessServices
{
    public class GooglePlacesService: IGooglePlacesService
    {
        public List<GooglePlacesBO> GetGooglePropertyAddressDetails(string Search)
        {
            try
            {
                string GoogleAPIKey = System.Configuration.ConfigurationManager.AppSettings["GoogleAPIKey"];
                using (var Client = new MapsAPIClient(GoogleAPIKey)) //ED
                {
                    ComponentsFilter c = new ComponentsFilter();
                    c.Add("country", "US");
                    PlaceAutocompleteResponse AutocompleteResponse = Client.Places.AutoComplete(Search, null, null, null, null, null, c);
                    List<GooglePlacesBO> Response = new List<GooglePlacesBO>();
                    foreach (PlacePrediction Prediction in AutocompleteResponse.Predictions)
                    {
                        PlaceDetailsResponse DetailsResponse = Client.Places.GetPlaceDetails(Prediction.PlaceId);
                        GooglePlacesBO googleResponse = new GooglePlacesBO();
                        googleResponse.PropertyAddress_Full = DetailsResponse.Result.FormattedAddress.Replace(", USA", "");
                        googleResponse.PropertyAddress = DetailsResponse.Result.Name;
                        googleResponse.IsFromTaxRoll = false;

                        googleResponse.City = DetailsResponse.Result.AddressComponents.
                            Where(a => a.Types.Any(t => t == PlaceResultTypeEnum.Locality)).DefaultIfEmpty(new Address { LongName = "" }).First().LongName;
                        googleResponse.CadCode = DetailsResponse.Result.AddressComponents.
                            Where(a => a.Types.Any(t => t == PlaceResultTypeEnum.AdministrativeAreaLevel2)).DefaultIfEmpty(new Address { LongName = "" }).First().LongName;
                        googleResponse.CadCode = googleResponse.CadCode.Replace(" County", "");
                        googleResponse.Zip = DetailsResponse.Result.AddressComponents.
                            Where(a => a.Types.Any(t => t == PlaceResultTypeEnum.PostalCode)).DefaultIfEmpty(new Address { LongName = "" }).First().LongName;
                        googleResponse.State = DetailsResponse.Result.AddressComponents.
                            Where(a => a.Types.Any(t => t == PlaceResultTypeEnum.AdministrativeAreaLevel1)).DefaultIfEmpty(new Address { LongName = "" }).First().LongName;
                        Response.Add(googleResponse);
                    }
                    return Response;
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
    }
}
