const Listing = require('../models/listing');
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const wrapAsync = require('../utils/wrapAsync');
const ExpressError = require('../utils/ExpressError');
const mapToken = process.env.MAP_TOKEN ;
const geocodingClient = mbxGeocoding({ accessToken: mapToken});

module.exports.index = async (req, res) => {
    const allListings = await Listing.find({});
    res.render('index.ejs', { allListings });
}

module.exports.renderNewForm = (req,res)=>{
   res.render("new.ejs");
};  

module.exports.showListing = async(req,res)=>{
    let {id}=req.params;
    let specialData= await Listing.findById(id)
    .populate({path :"reviews",
         populate : {path:"author"}})
    .populate("owner");
    if(!specialData){
        req.flash("error","Cannot find that listing");
        return res.redirect("/listings");
    }
    res.render("show.ejs",{specialData});
};

module.exports.createListing = async(req,res)=>{
    let response = await geocodingClient
     .forwardGeocode({
        query: req.body.listing.location,
        limit: 1
    })
     .send();
    
    let url = req.file.path;
    let filename = req.file.filename;
    let newListings= new Listing(req.body.listing);
    newListings.owner = req.user._id; // Set the owner to the current user
    newListings.image = { url,filename };
    newListings.geometry = response.body.features[0].geometry;
    let savedListing = await newListings.save();

    req.flash("success","Successfully made a new listing");
    res.redirect("/listings");
};

module.exports.renderEditForm = async(req,res)=>{
    let {id} = req.params;
    const listing= await Listing.findById(id);
    if(!listing){
        req.flash("error","Cannot find that listing");
        return res.redirect("/listings");
    }

    let originalImageUrl = listing.image.url;
     originalImageUrl = originalImageUrl.replace("/upload","/upload/w_250");
    res.render("edit.ejs", {listing, originalImageUrl});
};

module.exports.updateListing = async(req,res)=>{
    let {id} = req.params;
    let listing = await Listing.findByIdAndUpdate(id,{...req.body.listing});
    
    if( typeof req.file !== "undefined"){
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = { url, filename }
    await listing.save();
    }
    req.flash("success","Successfully updated the listing");
    res.redirect(`/listings/${id}`);
};

module.exports.deleteListing = async(req,res)=>{
    let {id} = req.params;
    let deleteListing = await Listing.findByIdAndDelete(id);
    console.log(deleteListing);
    req.flash("success","successfully Deleted");
    res.redirect("/listings");
};

