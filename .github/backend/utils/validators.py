from marshmallow import Schema, fields, validate


class ProductSchema(Schema):
    name = fields.Str(required=True, validate=validate.Length(min=1, max=100))
    description = fields.Str(missing='')
    price = fields.Float(required=True, validate=validate.Range(min=0))
    stock_quantity = fields.Int(missing=0, validate=validate.Range(min=0))
    category = fields.Str(missing='')
    max_per_order = fields.Int(missing=10, validate=validate.Range(min=1))
    image_url = fields.Str(missing='')


class CustomerSchema(Schema):
    email = fields.Email(required=True)
    first_name = fields.Str(
        required=True, validate=validate.Length(min=1, max=50))
    last_name = fields.Str(
        required=True, validate=validate.Length(min=1, max=50))
    phone = fields.Str(missing='', validate=validate.Length(max=20))
    address = fields.Str(missing='')


class OrderItemSchema(Schema):
    product_id = fields.Int(required=True)
    quantity = fields.Int(required=True, validate=validate.Range(min=1))


class OrderSchema(Schema):
    customer = fields.Nested(CustomerSchema, required=True)
    order_items = fields.List(fields.Nested(
        OrderItemSchema), required=True, validate=validate.Length(min=1))
    delivery_fee = fields.Float(missing=0.0, validate=validate.Range(min=0))
    discount_amount = fields.Float(missing=0.0, validate=validate.Range(min=0))
    notes = fields.Str(missing='')
