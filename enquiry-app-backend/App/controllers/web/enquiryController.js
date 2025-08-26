const EnqueryModel = require("../../models/enquiry.model");

let enquiryInsert = (req, res) => {

    let { name, email, phone, message } = req.body;
    let enquiry = new EnqueryModel({ name, email, phone, message });
    enquiry.save()
    .then(() => {
        res.send({ status: 1, message: "Enquiry saved successfully" });
    }).catch((err) => {
        res.send({ status: 0, message: "Error while saving enquiry", error: err });
    });
}

let enquiryList = async (req, res) => {
    console.log("Fetching enquiry list");
    let enquiry = await EnqueryModel.find();
    res.send({ status: 1, enquiryList: enquiry });
}

let enquiryDelete = async(req, res) =>{
    let enId = req.params.id;
    let enquiry = await EnqueryModel.deleteOne({_id:enId})
    res.send({status: 1, message: "Enquiry deleted successfully", enquiry});
}

let enquirySingleRow = async(req, res) =>{
    let enId = req.params.id;
    let enquiry = await EnqueryModel.findOne({_id:enId});
    res.send({status: 1, enquiry});
} 

let enquiryUpdate = async(req, res) =>{
    let enquiryId = req.params.id;
    let { name, email, phone, message } = req.body;
    let updateobject = {name, email, phone, message};
    let updateres = await EnqueryModel.updateOne({_id:enquiryId},updateobject);
    res.send({status: 1, message: "Enquiry updated successfully", updateres});
}
module.exports = {
    enquiryInsert,
    enquiryList,
    enquiryDelete,
    enquirySingleRow,
    enquiryUpdate
};